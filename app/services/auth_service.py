from datetime import datetime, timezone

from sqlalchemy.orm import Session
from fastapi import HTTPException, status

from app.repositories.user_repository import get_user_by_email, create_user, update_user, update_user_password
from app.models.user import User
from app.utils.security import hash_password, verify_password, create_access_token


def register_user(database: Session, email: str, password: str, name: str):
    """
    Servicio de registro de usuario (RF_01 / CU_01).

    Flujo:
    1. Verifica que el correo no exista previamente (CU_01, paso 6-7).
    2. Hashea la contraseña con bcrypt (CU_01, paso 15 / RNF_01).
    3. Crea el usuario con rol 'user' (CU_01, paso 14).
    4. Retorna el usuario creado.

    Las validaciones de formato de correo, fuerza de contraseña y coincidencia
    de contraseñas se realizan en la capa de schemas (Pydantic).
    """
    # Verificar correo único (CU_01, paso 6)
    existing_user = get_user_by_email(database, email)

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="El correo electrónico ya está registrado. "
                   "Puede usar la opción de recuperar contraseña."
        )

    # Hashear contraseña (CU_01, paso 15 / RNF_01)
    hashed = hash_password(password)

    # Crear usuario (CU_01, paso 14)
    new_user = create_user(
        database=database,
        email=email,
        password_hash=hashed,
        name=name
    )

    # Log de registro (CU_01, postcondiciones)
    print(f"[LOG] Usuario registrado: {email} | ID: {new_user.id} | "
          f"Fecha: {datetime.now(timezone.utc).isoformat()}")

    return new_user


def login_user(database: Session, email: str, password: str):
    """
    Servicio de inicio de sesión autenticado (RF_02 / CU_02).

    Flujo:
    1. Busca usuario por correo electrónico (CU_02, paso 11).
    2. Compara la contraseña ingresada con el hash almacenado (CU_02, paso 12).
    3. Si las credenciales son correctas, genera un token JWT (CU_02, paso 13).
    4. Si son incorrectas, muestra mensaje genérico (CU_02, paso 16).

    El mensaje de error es genérico para no revelar si el correo existe o no
    en el sistema (CU_02, notas de seguridad).
    """
    # Mensaje genérico de error (CU_02, paso 16)
    credentials_error = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Correo electrónico o contraseña incorrectos",
        headers={"WWW-Authenticate": "Bearer"},
    )

    # Buscar usuario por correo (CU_02, paso 11)
    user = get_user_by_email(database, email)

    if not user:
        # Prevenir Timing Attacks (Enumeración de usuarios):
        # Hasheamos un password falso para que el tiempo de respuesta
        # sea el mismo exista o no el usuario en la BD.
        hash_password("dummy_password_for_timing_attack_prevention")
        raise credentials_error

    # Verificar contraseña contra hash (CU_02, paso 12)
    if not verify_password(password, user.password_hash):
        # Log de intento fallido (CU_02, postcondiciones)
        print(f"[LOG] Intento de login fallido: {email} | "
              f"Fecha: {datetime.now(timezone.utc).isoformat()}")
        raise credentials_error

    # Crear token JWT (CU_02, paso 13)
    access_token = create_access_token(
        data={"sub": str(user.id), "email": user.email, "role": user.role}
    )

    # Log de inicio de sesión exitoso (CU_02, paso 14)
    print(f"[LOG] Inicio de sesión exitoso: {email} | ID: {user.id} | "
          f"Fecha: {datetime.now(timezone.utc).isoformat()}")

    return access_token, user


def update_user_profile(database: Session, user: User, name: str, email: str):
    """
    Servicio para actualizar el perfil del usuario (RF_04 / CU_04).
    Verifica que el correo no esté registrado por otro usuario.
    Registra la transacción en el log de auditoría con fecha y hora.
    """
    # Validar correo único si cambió
    if email != user.email:
        existing_user = get_user_by_email(database, email)
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Este correo electrónico ya está registrado por otro usuario."
            )

    # Actualizar la información en la base de datos
    updated_user = update_user(
        database=database,
        user=user,
        name=name,
        email=email
    )

    # Registro de auditoría (CU_04, paso 16)
    print(f"[AUDIT] Perfil actualizado: ID {updated_user.id} | "
          f"Nombre anterior: '{user.name}' -> Nuevo: '{name}' | "
          f"Correo anterior: '{user.email}' -> Nuevo: '{email}' | "
          f"Fecha: {datetime.now(timezone.utc).isoformat()}")

    return updated_user


def change_user_password(
    database, user, current_password: str, new_password: str
):
    """
    Servicio de cambio seguro de contraseña del usuario autenticado.

    Flujo:
    1. Verifica que la contraseña actual ingresada coincida con el hash almacenado.
    2. Verifica que la nueva contraseña sea diferente a la actual.
    3. Hashea la nueva contraseña con bcrypt (RNF_01).
    4. Actualiza el hash en la base de datos conservando todos los registros del usuario.
    5. Registra el evento en el log de auditoría.
    """
    # 1. Verificar contraseña actual (previene cambios no autorizados)
    if not verify_password(current_password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="La contraseña actual ingresada es incorrecta"
        )

    # 2. Verificar que la nueva contraseña no sea igual a la actual
    if verify_password(new_password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="La nueva contraseña no puede ser igual a la contraseña actual"
        )

    # 3. Hashear la nueva contraseña (RNF_01 — nunca en texto plano)
    new_hash = hash_password(new_password)

    # 4. Persistir en la base de datos
    updated_user = update_user_password(
        database=database,
        user=user,
        new_password_hash=new_hash
    )

    # 5. Registro de auditoría
    print(f"[AUDIT] Contraseña cambiada exitosamente: ID {updated_user.id} | "
          f"Email: {updated_user.email} | "
          f"Fecha: {datetime.now(timezone.utc).isoformat()}")

    return updated_user


def delete_user_account(database: Session, user: User):
    """
    Servicio para eliminar de forma segura y completa la cuenta del usuario autenticado (DELETE /api/auth/me).
    Garantiza integridad referencial y maneja de forma segura las relaciones de base de datos.
    Reestablece la capacidad disponible de los eventos si hay reservas confirmadas activas.
    """
    from app.models.reservation import Reservation
    from app.models.ticket import Ticket
    from app.models.ticket_validation import TicketValidation
    from app.models.simulated_payment import SimulatedPayment
    from app.models.password_reset import PasswordReset
    from app.models.event import Event
    import random
    import string

    # 1. Obtener todas las reservas de este usuario
    reservations = database.query(Reservation).filter(Reservation.user_id == user.id).all()

    for reservation in reservations:
        # Si la reserva estaba confirmada o pendiente, devolver los cupos al evento
        if reservation.status in ["confirmed", "pending_payment"]:
            event = database.query(Event).filter(Event.id == reservation.event_id).first()
            if event:
                event.available_capacity += reservation.quantity
                # Si el evento estaba "sold_out", cambiar el estado a "available" al liberar cupos
                if event.status == "sold_out" and event.available_capacity > 0:
                    event.status = "available"

        # Buscar tickets asociados a esta reserva
        tickets = database.query(Ticket).filter(Ticket.reservation_id == reservation.id).all()
        for ticket in tickets:
            # Eliminar validaciones del ticket
            database.query(TicketValidation).filter(TicketValidation.ticket_id == ticket.id).delete()
            # Eliminar ticket
            database.delete(ticket)

        # Eliminar pagos simulados de la reserva
        database.query(SimulatedPayment).filter(SimulatedPayment.reservation_id == reservation.id).delete()

        # Eliminar la reserva física
        database.delete(reservation)

    # 2. Eliminar tickets directos asociados al usuario (por seguridad, en caso de inconsistencias)
    direct_tickets = database.query(Ticket).filter(Ticket.user_id == user.id).all()
    for ticket in direct_tickets:
        database.query(TicketValidation).filter(TicketValidation.ticket_id == ticket.id).delete()
        database.delete(ticket)

    # 3. Eliminar password_resets del usuario
    database.query(PasswordReset).filter(PasswordReset.user_id == user.id).delete()

    # 4. Eliminar validaciones de tickets realizadas POR este usuario (en caso de que fuera validador/admin)
    database.query(TicketValidation).filter(TicketValidation.validated_by == user.id).delete()

    # 5. Comprobar si ha creado o modificado eventos en el sistema (por ejemplo, si es admin)
    created_events_count = database.query(Event).filter(Event.created_by == user.id).count()
    updated_events_count = database.query(Event).filter(Event.updated_by == user.id).count()

    if created_events_count > 0 or updated_events_count > 0:
        # Anonimizar cuenta (Soft Delete / GDPR compliance) para mantener la integridad referencial de los eventos
        # Scrambler de email para liberar su correo actual y permitir nuevos registros
        random_suffix = ''.join(random.choices(string.ascii_lowercase + string.digits, k=6))
        user.email = f"deleted_{user.id}_{random_suffix}@reservent.internal"
        user.name = "Usuario Eliminado"
        user.password_hash = hash_password(''.join(random.choices(string.ascii_letters + string.digits, k=32)))
        user.role = "deleted"
        user.updated_at = datetime.now(timezone.utc)
        print(f"[AUDIT] Usuario ID {user.id} anominizado por soft-delete (creó/editó eventos).")
    else:
        # Hard Delete físico si no ha creado eventos
        database.delete(user)
        print(f"[AUDIT] Usuario ID {user.id} eliminado físicamente de la base de datos.")

    database.commit()

