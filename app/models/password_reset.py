from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship

from app.database import Base


class PasswordReset(Base):
    """
    Entidad PasswordReset - Módulo 1: Recuperación de Contraseña (RF_03).
    Almacena los códigos de recuperación de contraseña de los usuarios y su fecha de expiración.
    """
    __tablename__ = "password_resets"

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False)
    reset_code = Column(String(120), index=True, nullable=False)
    expires_at = Column(DateTime, nullable=False)
    used_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, nullable=False, default=lambda: datetime.now(timezone.utc))

    user = relationship("User")

    def __repr__(self):
        return f"<PasswordReset(id={self.id}, user_id={self.user_id}, reset_code='{self.reset_code}')>"
