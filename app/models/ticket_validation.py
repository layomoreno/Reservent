from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship

from app.database import Base


class TicketValidation(Base):
    """
    Entidad TicketValidation - Módulo de Validación de Ticket Digital (RF_17).
    Registra el historial de escaneo y validación de tickets por administradores.
    """
    __tablename__ = "ticket_validations"

    id = Column(Integer, primary_key=True, autoincrement=True)
    ticket_id = Column(Integer, ForeignKey("tickets.id"), index=True, nullable=False)
    validated_by = Column(Integer, ForeignKey("users.id"), index=True, nullable=False)
    validation_result = Column(String(30), nullable=False)  # 'valid', 'invalid', 'already_used'
    validation_datetime = Column(DateTime, nullable=False, default=lambda: datetime.now(timezone.utc))
    notes = Column(Text, nullable=True)

    ticket = relationship("Ticket")
    validator = relationship("User")

    def __repr__(self):
        return f"<TicketValidation(id={self.id}, ticket_id={self.ticket_id}, result='{self.validation_result}')>"
