from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship

from app.database import Base


class Ticket(Base):
    """
    Entidad Ticket - Módulo de Almacenamiento de Reservas y Tickets (RF_16).
    Almacena los tickets digitales válidos, sus códigos QR y seriales únicos.
    """
    __tablename__ = "tickets"

    id = Column(Integer, primary_key=True, autoincrement=True)
    reservation_id = Column(Integer, ForeignKey("reservations.id"), index=True, nullable=False)
    ticket_code = Column(String(120), unique=True, nullable=False)
    qr_code_url = Column(String(255), nullable=True)
    status = Column(String(30), nullable=False, index=True, default="active")  # 'active', 'used', 'cancelled'
    generated_at = Column(DateTime, nullable=False, default=lambda: datetime.now(timezone.utc))
    used_at = Column(DateTime, nullable=True)
    user_id = Column(Integer, ForeignKey("users.id"), index=True, nullable=False)

    reservation = relationship("Reservation")
    user = relationship("User")

    @property
    def event(self):
        """
        Propiedad virtual que retorna el evento asociado al ticket a través de la reserva.
        Permite la serialización directa del evento usando Pydantic.
        """
        return self.reservation.event if self.reservation else None

    def __repr__(self):
        return f"<Ticket(id={self.id}, code='{self.ticket_code}', status='{self.status}')>"
