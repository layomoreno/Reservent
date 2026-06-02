from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship

from app.database import Base


class Reservation(Base):
    """
    Entidad Reservation - Módulo de Reservas (RF_09, RF_10, RF_12).
    Almacena las solicitudes de reserva de entradas de los usuarios.
    """
    __tablename__ = "reservations"

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id"), index=True, nullable=False)
    event_id = Column(Integer, ForeignKey("events.id"), index=True, nullable=False)
    quantity = Column(Integer, nullable=False)
    status = Column(String(30), nullable=False, index=True, default="pending_payment")  # 'pending_payment', 'confirmed', 'rejected', 'cancelled'
    created_at = Column(DateTime, nullable=False, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, nullable=True)

    user = relationship("User")
    event = relationship("Event")

    def __repr__(self):
        return f"<Reservation(id={self.id}, user_id={self.user_id}, event_id={self.event_id}, status='{self.status}')>"
