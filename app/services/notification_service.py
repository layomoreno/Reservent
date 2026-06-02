from sqlalchemy.orm import Session
from app.repositories.notification_repository import notification_repository
from app.services.notifications.factory import NotificationFactory
from app.services.notifications.strategies import InAppStrategy, EmailStrategy, PushStrategy, CompositeNotificationStrategy
from app.services.notifications.states import NotificationStateMachine
from app.core.event_bus import event_bus
from app.core.websocket_manager import websocket_manager
from app.database import SessionLocal

class NotificationService:
    def __init__(self):
        # Register strategies (Strategy Pattern)
        self.in_app_strategy = InAppStrategy(websocket_manager)
        self.strategies = [
            self.in_app_strategy,
            EmailStrategy(),
            PushStrategy()
        ]

    def subscribe_to_events(self):
        """
        Suscripción a todos los eventos relevantes del sistema.
        """
        event_bus.subscribe("TICKET_PURCHASED", self.handle_ticket_purchased)
        event_bus.subscribe("TICKET_VALIDATED", self.handle_ticket_validated)
        event_bus.subscribe("EVENT_UPDATED", self.handle_event_updated)
        event_bus.subscribe("EVENT_DELETED", self.handle_event_deleted)

    async def _process_notification(self, payload: dict):
        user_id = payload["user_id"]
        n_type = payload["type"]
        title = payload["title"]
        message = payload["message"]
        data = payload.get("data", {})
        if data is None:
            data = {}
        if isinstance(data, dict):
            if "type" not in data:
                data = dict(data)
                data["type"] = n_type

        # 1. Guardar en Base de Datos (Repository Pattern)
        db = SessionLocal()
        try:
            db_notif = notification_repository.create_notification(
                db, user_id, n_type, title, message, data, status="pending"
            )
            notif_id = db_notif.id
            
            # 2. Despachar usando Estrategias (Strategy + Composite Pattern)
            # Primero intentamos la entrega en tiempo real vía WebSocket (In-App)
            delivered_via_app = await self.in_app_strategy.send(notif_id, user_id, title, message, data)
            
            # Las demás estrategias (Email, Push, etc.) se agrupan mediante Composite para envío concurrente
            other_strategies = [s for s in self.strategies if s != self.in_app_strategy]
            composite = CompositeNotificationStrategy(other_strategies)
            await composite.send(notif_id, user_id, title, message, data)

            # 3. Actualizar Estado (State Pattern robusto con Máquina de Estados)
            target_status = "delivered" if delivered_via_app else "sent"
            if NotificationStateMachine.can_transition(db_notif.status, target_status):
                db_notif.status = target_status
                db.commit()
            
        except Exception as e:
            print(f"[NotificationService] Error processing notification: {e}")
        finally:
            db.close()

    async def handle_ticket_purchased(self, user_id: int, event_name: str, quantity: int):
        payload = NotificationFactory.create_ticket_purchase_notification(user_id, event_name, quantity)
        await self._process_notification(payload)

    async def handle_ticket_validated(self, admin_id: int, ticket_code: str, status: str):
        # 1. Notificar al Admin/Validador (Observer + Strategy)
        payload_admin = NotificationFactory.create_ticket_validation_notification(admin_id, ticket_code, status)
        await self._process_notification(payload_admin)

        # 2. Notificar al Propietario del Ticket en tiempo real
        db = SessionLocal()
        try:
            from app.models.ticket import Ticket
            ticket = db.query(Ticket).filter(Ticket.ticket_code == ticket_code).first()
            if ticket and ticket.user_id:
                ev_name = ticket.reservation.event.name if (ticket.reservation and ticket.reservation.event) else "Evento"
                title = "Acceso Registrado" if status == "valid" else "Intento de Acceso"
                msg = f"Tu ticket para '{ev_name}' ha sido escaneado y validado con éxito." if status == "valid" else f"Se detectó un intento de escaneo inválido de tu ticket para '{ev_name}'."
                
                payload_owner = {
                    "user_id": ticket.user_id,
                    "type": "ticket",
                    "title": title,
                    "message": msg,
                    "data": {"ticket_code": ticket_code, "status": status, "event_name": ev_name}
                }
                await self._process_notification(payload_owner)
        except Exception as e:
            print(f"[NotificationService] Error notifying ticket owner: {e}")
        finally:
            db.close()

    async def handle_event_updated(self, user_id: int, event_name: str, status: str):
        payload = NotificationFactory.create_event_update_notification(user_id, event_name, status)
        await self._process_notification(payload)

    async def handle_event_deleted(self, event_id: int):
        # Transmitir a todos los usuarios conectados para el Thanos Snap (Realtime)
        try:
            await websocket_manager.broadcast({
                "type": "EVENT_DELETED",
                "event_id": event_id
            })
        except Exception as e:
            print(f"[NotificationService] Error broadcasting EVENT_DELETED: {e}")

notification_service = NotificationService()
