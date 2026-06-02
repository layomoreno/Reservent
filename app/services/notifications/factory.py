class NotificationFactory:
    """
    Factory Pattern para construir el contenido y metadatos de las notificaciones
    dependiendo de su tipo.
    """
    
    @staticmethod
    def create_ticket_purchase_notification(user_id: int, event_name: str, quantity: int):
        return {
            "user_id": user_id,
            "type": "ticket",
            "title": "¡Tickets Comprados!",
            "message": f"Has adquirido {quantity} ticket(s) para {event_name}. Ya puedes descargarlos.",
            "data": {"event_name": event_name, "quantity": quantity, "action": "view_tickets"}
        }

    @staticmethod
    def create_ticket_validation_notification(admin_id: int, ticket_code: str, status: str):
        title = "Ticket Validado" if status == "valid" else "Ticket Rechazado"
        msg = f"El ticket {ticket_code} fue marcado como {status}."
        return {
            "user_id": admin_id,
            "type": "security",
            "title": title,
            "message": msg,
            "data": {"ticket_code": ticket_code, "status": status}
        }
    
    @staticmethod
    def create_event_update_notification(user_id: int, event_name: str, status: str):
        return {
            "user_id": user_id,
            "type": "event",
            "title": "Actualización de Evento",
            "message": f"El evento {event_name} ha cambiado su estado a {status}.",
            "data": {"event_name": event_name, "status": status}
        }

    @staticmethod
    def create_system_notification(user_id: int, title: str, message: str):
        return {
            "user_id": user_id,
            "type": "system",
            "title": title,
            "message": message,
            "data": {}
        }
