from enum import Enum

class NotificationState(str, Enum):
    PENDING = "pending"
    SENT = "sent"
    DELIVERED = "delivered"
    READ = "read"
    FAILED = "failed"
    ARCHIVED = "archived"


class NotificationStateMachine:
    """
    Controlador de transiciones de estado para las notificaciones.
    En un enfoque pragmático para aplicaciones web (FastAPI/SQLAlchemy),
    este validador de transiciones actúa como el cerebro del patrón State,
    evitando que la notificación sufra cambios de estado inválidos.
    """
    _transitions = {
        NotificationState.PENDING: [NotificationState.SENT, NotificationState.DELIVERED, NotificationState.FAILED],
        NotificationState.SENT: [NotificationState.READ, NotificationState.FAILED, NotificationState.ARCHIVED],
        NotificationState.DELIVERED: [NotificationState.READ, NotificationState.FAILED, NotificationState.ARCHIVED],
        NotificationState.FAILED: [NotificationState.PENDING, NotificationState.ARCHIVED],
        NotificationState.READ: [NotificationState.ARCHIVED],
        NotificationState.ARCHIVED: []  # Estado terminal
    }

    @classmethod
    def can_transition(cls, current_state: str, new_state: str) -> bool:
        """
        Verifica si la transición de un estado a otro es válida.
        """
        try:
            current = NotificationState(current_state)
            target = NotificationState(new_state)
            return target in cls._transitions.get(current, [])
        except ValueError:
            return False

