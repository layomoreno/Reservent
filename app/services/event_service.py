from datetime import datetime, timezone
from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.repositories.event_repository import (
    create_event,
    get_event_by_id,
    update_event_db
)
from app.models.reservation import Reservation
from app.models.event import Event


def create_new_event(
    database: Session,
    user_id: int,
    name: str,
    description: str,
    event_type: str,
    modality: str,
    location: str,
    start_datetime: datetime,
    end_datetime: datetime,
    total_capacity: int
):
    """
    Crea un nuevo evento reservable (RF_05).
    Valida que la fecha de inicio sea futura y que los cupos sean mayores a cero.
    """
    if total_capacity <= 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Los cupos disponibles deben ser mayores a cero"
        )

    # Validar fecha futura
    now = datetime.now(timezone.utc)
    # Reemplazar tzinfo si no tiene
    start_dt = start_datetime
    if start_dt.tzinfo is None:
        start_dt = start_dt.replace(tzinfo=timezone.utc)

    if start_dt <= now:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="La fecha de inicio del evento debe ser una fecha futura"
        )

    return create_event(
        database=database,
        created_by=user_id,
        name=name,
        description=description,
        event_type=event_type,
        modality=modality,
        location=location,
        start_datetime=start_datetime,
        end_datetime=end_datetime,
        total_capacity=total_capacity
    )


def update_existing_event(
    database: Session,
    event_id: int,
    user_id: int,
    name: str,
    description: str,
    event_type: str,
    modality: str,
    location: str,
    start_datetime: datetime,
    end_datetime: datetime,
    total_capacity: int,
    status_str: str
):
    """
    Edita un evento existente con restricciones (RF_06).
    1. No permite editar si el evento ya inició o finalizó.
    2. No permite reducir cupos totales por debajo de las reservas ya confirmadas.
    """
    event = get_event_by_id(database, event_id)
    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="El evento especificado no existe"
        )

    if event.created_by != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="No tienes permisos para modificar este evento"
        )

    # Regla 1: No permitir editar eventos que ya hayan iniciado
    now = datetime.now(timezone.utc)
    start_dt = event.start_datetime
    if start_dt.tzinfo is None:
        start_dt = start_dt.replace(tzinfo=timezone.utc)

    if start_dt <= now:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No se pueden editar eventos o servicios que ya han iniciado o finalizado"
        )

    # Validar que la nueva fecha propuesta también sea futura
    new_start_dt = start_datetime
    if new_start_dt.tzinfo is None:
        new_start_dt = new_start_dt.replace(tzinfo=timezone.utc)
    if new_start_dt <= now:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="La nueva fecha de inicio propuesta debe ser futura"
        )

    # Obtener el total de entradas ya confirmadas para este evento
    confirmed_qty = database.query(func.sum(Reservation.quantity)).filter(
        Reservation.event_id == event_id,
        Reservation.status == "confirmed"
    ).scalar() or 0

    # Regla 2: No permitir reducir cupos totales por debajo de las reservas confirmadas
    if total_capacity < confirmed_qty:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"No se puede reducir la capacidad por debajo de las reservas ya confirmadas ({confirmed_qty})"
        )

    # Calcular la capacidad disponible restante
    available_capacity = total_capacity - confirmed_qty

    # Si la capacidad disponible es 0, poner como agotado automáticamente si estaba disponible
    updated_status = status_str
    if available_capacity == 0 and status_str == "available":
        updated_status = "sold_out"
    elif available_capacity > 0 and status_str == "sold_out":
        updated_status = "available"

    updated_event = update_event_db(
        database=database,
        event=event,
        name=name,
        description=description,
        event_type=event_type,
        modality=modality,
        location=location,
        start_datetime=start_datetime,
        end_datetime=end_datetime,
        total_capacity=total_capacity,
        available_capacity=available_capacity,
        status=updated_status,
        updated_by=user_id
    )

    # Publicar actualización (Observer Pattern)
    try:
        from app.core.event_bus import event_bus
        event_bus.publish_sync(
            "EVENT_UPDATED",
            user_id=user_id,
            event_name=name,
            status=updated_status
        )
    except Exception as e:
        print(f"[EventBus] Error publishing EVENT_UPDATED: {e}")

    return updated_event


def cancel_event_service(database: Session, event_id: int, user_id: int):
    """
    Cancela un evento o servicio reservable (RF_08).
    Permite cancelar SOLO si no existen reservas confirmadas ni tickets activos emitidos.
    En caso de éxito, cambia el estado del evento a 'cancelled' y cancela las reservas pendientes.
    """
    event = get_event_by_id(database, event_id)
    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="El evento especificado no existe"
        )

    if event.created_by != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="No tienes permisos para modificar este evento"
        )

    # 1. Verificar si existen reservas confirmadas
    confirmed_reservations_exist = database.query(Reservation).filter(
        Reservation.event_id == event_id,
        Reservation.status == "confirmed"
    ).first()

    if confirmed_reservations_exist:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No puedes cancelar este evento porque existen reservas confirmadas. No es posible cancelar un evento con reservas confirmadas."
        )

    # Verificación estricta adicional: Validar que no haya tickets activos emitidos
    from app.models.ticket import Ticket
    active_tickets_exist = database.query(Ticket).join(Reservation).filter(
        Reservation.event_id == event_id,
        Ticket.status == "active"
    ).first()

    if active_tickets_exist:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No puedes cancelar este evento porque existen tickets activos emitidos y en poder de los usuarios."
        )

    # 2. Si es seguro cancelar: Actualizar estados a 'cancelled' en la base de datos
    tickets_to_cancel = database.query(Ticket).join(Reservation).filter(Reservation.event_id == event_id).all()
    for t in tickets_to_cancel:
        t.status = "cancelled"

    # 2.2 Cancelar reservas
    reservations_to_cancel = database.query(Reservation).filter(Reservation.event_id == event_id).all()
    for res in reservations_to_cancel:
        res.status = "cancelled"

    # 2.3 Cancelar el evento
    event.status = "cancelled"
    database.commit()

    # Publicar cancelación (Observer Pattern)
    try:
        from app.core.event_bus import event_bus
        event_bus.publish_sync(
            "EVENT_DELETED",
            event_id=event_id
        )
    except Exception as e:
        print(f"[EventBus] Error publishing EVENT_DELETED: {e}")

    print(f"[AUDIT] Evento ID {event_id} cancelado correctamente por el Administrador ID {user_id}.")
    return {"message": "Evento cancelado correctamente"}
