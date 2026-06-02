from abc import ABC, abstractmethod
import asyncio

class NotificationStrategy(ABC):
    @abstractmethod
    async def send(self, notification_id: int, user_id: int, title: str, message: str, data: dict = None) -> bool:
        pass


class InAppStrategy(NotificationStrategy):
    """
    Estrategia para enviar notificaciones en tiempo real vía WebSockets a la interfaz de usuario.
    """
    def __init__(self, websocket_manager):
        self.manager = websocket_manager

    async def send(self, notification_id: int, user_id: int, title: str, message: str, data: dict = None) -> bool:
        try:
            payload = {
                "id": notification_id,
                "type": data.get("type", "system") if data else "system",
                "title": title,
                "message": message,
                "data": data
            }
            # Enviar mensaje al websocket del usuario si está conectado
            await self.manager.send_personal_message(payload, user_id)
            return True
        except Exception as e:
            print(f"[InAppStrategy] Error enviando a WebSocket: {e}")
            return False


class EmailStrategy(NotificationStrategy):
    """
    Estrategia mock para envío de correos electrónicos.
    """
    async def send(self, notification_id: int, user_id: int, title: str, message: str, data: dict = None) -> bool:
        print(f"[EmailStrategy] Enviando correo a User {user_id} - {title}: {message}")
        # Aquí iría la integración real con SendGrid, AWS SES, etc.
        await asyncio.sleep(0.1) # Simulate network delay
        return True


class PushStrategy(NotificationStrategy):
    """
    Estrategia mock para envío de notificaciones Push (Mobile).
    """
    async def send(self, notification_id: int, user_id: int, title: str, message: str, data: dict = None) -> bool:
        print(f"[PushStrategy] Push notification a User {user_id} - {title}")
        # Aquí iría la integración real con Firebase Cloud Messaging (FCM) o APNs.
        await asyncio.sleep(0.1)
        return True


class CompositeNotificationStrategy(NotificationStrategy):
    """
    Patrón Composite (Estructural): Permite tratar un grupo de estrategias 
    de notificación como si fuera una sola estrategia unificada.
    El cliente (NotificationService) interactúa con una interfaz simple
    sin preocuparse de si se está despachando por 1 o 10 canales en paralelo.
    """
    def __init__(self, strategies: list[NotificationStrategy]):
        self._strategies = strategies

    async def send(self, notification_id: int, user_id: int, title: str, message: str, data: dict = None) -> bool:
        # Ejecutar todas las estrategias de envío en paralelo
        tasks = [strategy.send(notification_id, user_id, title, message, data) for strategy in self._strategies]
        results = await asyncio.gather(*tasks, return_exceptions=True)
        
        # Retorna True si al menos una estrategia se ejecutó con éxito
        return any(res for res in results if isinstance(res, bool) and res)

