from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship

from app.database import Base


class Event(Base):
    """
    Entidad Event - Módulo de Eventos (RF_05, RF_06, RF_07).
    Almacena los eventos o servicios reservables del sistema.
    """
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, autoincrement=True)
    created_by = Column(Integer, ForeignKey("users.id"), index=True, nullable=False)
    name = Column(String(150), nullable=False)
    description = Column(Text, nullable=True)
    event_type = Column(String(50), nullable=False, default="event")  # 'event', 'service'
    modality = Column(String(30), nullable=False, default="presencial")  # 'presencial', 'virtual', 'hibrido'
    location = Column(String(180), nullable=True)
    start_datetime = Column(DateTime, nullable=False)
    end_datetime = Column(DateTime, nullable=True)
    total_capacity = Column(Integer, nullable=False)
    available_capacity = Column(Integer, nullable=False)
    status = Column(String(30), nullable=False, index=True, default="available")  # 'available', 'sold_out', 'finished', 'cancelled'
    created_at = Column(DateTime, nullable=False, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, nullable=True)
    updated_by = Column(Integer, ForeignKey("users.id"), nullable=True)

    creator = relationship("User", foreign_keys=[created_by])
    updater = relationship("User", foreign_keys=[updated_by])

    def __repr__(self):
        return f"<Event(id={self.id}, name='{self.name}', type='{self.event_type}', status='{self.status}')>"
