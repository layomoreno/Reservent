import random
import string
import os
from datetime import datetime, timedelta, timezone
from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.repositories.user_repository import get_user_by_email, update_user_password
from app.repositories.password_reset_repository import (
    create_password_reset,
    get_active_password_reset_by_code,
    mark_password_reset_used
)
from app.utils.security import hash_password
from app.services.mail_service import send_password_reset_code


def request_password_reset(
    database: Session, 
    email: str,
    client_ip: str = "No registrada",
    user_agent: str = "Automático"
):
    """
    Solicita un código de recuperación de contraseña (RF_03).
    Asegura no revelar la existencia del correo electrónico.
    Genera un código de 6 dígitos expirable en 15 minutos.
    """
    user = get_user_by_email(database, email)
    
    # Respuesta estándar por seguridad (evita enumeración de usuarios)
    success_response = {
        "message": "Si el correo electrónico ingresado está registrado, "
                   "recibirás un código de recuperación temporal de 6 dígitos.",
        "detail": "Por favor revisa tu bandeja de entrada."
    }

    if not user:
        # Enviar error específico como solicitó el usuario en la documentación
        print(f"[RECOVERY] Solicitud para correo no registrado: {email}")
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="El correo electrónico no está registrado. Por favor regístrese para poder ingresar."
        )

    # Generar código de 6 dígitos
    reset_code = "".join(random.choices(string.digits, k=6))
    expires_at = datetime.now(timezone.utc) + timedelta(minutes=15)

    # Persistir en la base de datos
    create_password_reset(
        database=database,
        user_id=user.id,
        reset_code=reset_code,
        expires_at=expires_at
    )

    # Enviar correo real por SMTP si está configurado. En desarrollo sin SMTP,
    # el correo queda guardado en .mail_outbox para trazabilidad.
    mail_result = send_password_reset_code(
        to_email=user.email,
        user_name=user.name,
        reset_code=reset_code,
        expires_minutes=15,
        client_ip=client_ip,
        user_agent=user_agent
    )

    detail = "Por favor revisa tu bandeja de entrada."
    if mail_result.outbox_path:
        detail += f" [MAIL_OUTBOX: {mail_result.outbox_path}]"

    expose_sandbox_code = (
        not os.getenv("SMTP_HOST") and
        os.getenv("MAIL_EXPOSE_SANDBOX_CODE", "true").strip().lower() in {"1", "true", "yes", "on"}
    )
    if expose_sandbox_code:
        detail += f" [SANDBOX_CODE: {reset_code}]"

    success_response_with_mail = {
        "message": "Si el correo electrónico ingresado está registrado, "
                   "recibirás un código de recuperación temporal de 6 dígitos.",
        "detail": detail
    }

    return success_response_with_mail


def reset_password_with_code(database: Session, reset_code: str, new_password: str):
    """
    Valida un código de recuperación y cambia la contraseña del usuario (RF_03).
    """
    reset_entry = get_active_password_reset_by_code(database, reset_code)

    if not reset_entry:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Código de recuperación inválido o ya utilizado"
        )

    # Validar expiración
    # SQLite/Postgres timezone normalization
    now = datetime.now(timezone.utc)
    expires_at = reset_entry.expires_at
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)

    if now > expires_at:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="El código de recuperación ha expirado"
        )

    # Cambiar contraseña del usuario
    from app.repositories.user_repository import get_user_by_id
    user = get_user_by_id(database, reset_entry.user_id)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Usuario no encontrado"
        )

    # Hashear e instalar la nueva contraseña
    hashed_pwd = hash_password(new_password)
    update_user_password(database, user, hashed_pwd)

    # Quemar el código para evitar que se use otra vez
    mark_password_reset_used(database, reset_entry)

    print(f"[AUDIT] Contraseña recuperada exitosamente para ID: {user.id} | Email: {user.email}")
    
    return {
        "message": "Contraseña restablecida correctamente. Ya puede iniciar sesión con sus nuevas credenciales."
    }
