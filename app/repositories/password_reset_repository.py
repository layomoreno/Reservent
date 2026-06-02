from datetime import datetime, timezone
from sqlalchemy.orm import Session

from app.models.password_reset import PasswordReset


def create_password_reset(database: Session, user_id: int, reset_code: str, expires_at: datetime):
    """
    Registra un nuevo código de recuperación de contraseña.
    """
    reset_entry = PasswordReset(
        user_id=user_id,
        reset_code=reset_code,
        expires_at=expires_at,
        created_at=datetime.now(timezone.utc)
    )
    database.add(reset_entry)
    database.commit()
    database.refresh(reset_entry)
    return reset_entry


def get_active_password_reset_by_code(database: Session, reset_code: str):
    """
    Busca un código de recuperación activo (que no haya sido usado y que no haya expirado).
    """
    now = datetime.now(timezone.utc)
    # SQLite no maneja timezone de forma nativa a veces, así que buscamos de forma genérica
    # y realizamos validaciones adicionales en el servicio.
    return database.query(PasswordReset).filter(
        PasswordReset.reset_code == reset_code,
        PasswordReset.used_at.is_(None)
    ).first()


def mark_password_reset_used(database: Session, reset_entry: PasswordReset):
    """
    Marca un código de recuperación como utilizado.
    """
    reset_entry.used_at = datetime.now(timezone.utc)
    database.commit()
    database.refresh(reset_entry)
    return reset_entry
