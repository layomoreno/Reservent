from datetime import datetime, timezone
from sqlalchemy.orm import Session
from sqlalchemy import or_

from app.models.event import Event


def sync_event_status_and_capacity(database: Session, event: Event):
    if not event:
        return
    
    from app.models.reservation import Reservation
    from sqlalchemy import func
    
    # Calcular reservas confirmadas
    confirmed_qty = database.query(func.sum(Reservation.quantity)).filter(
        Reservation.event_id == event.id,
        Reservation.status == "confirmed"
    ).scalar() or 0
    
    # Capacidad disponible restante = total - confirmadas
    event.available_capacity = max(0, event.total_capacity - confirmed_qty)
    
    # Determinar estado según fecha y capacidad
    now = datetime.now(timezone.utc)
    start_dt = event.start_datetime
    if start_dt.tzinfo is None:
        start_dt = start_dt.replace(tzinfo=timezone.utc)
        
    end_dt = event.end_datetime
    if end_dt is not None:
        if end_dt.tzinfo is None:
            end_dt = end_dt.replace(tzinfo=timezone.utc)
        is_expired = end_dt <= now
    else:
        is_expired = start_dt <= now
        
    if is_expired:
        if event.status != "cancelled":
            event.status = "finished"
    else:
        if event.status != "cancelled":
            if event.available_capacity <= 0:
                event.status = "sold_out"
            else:
                event.status = "available"


def get_event_by_id(database: Session, event_id: int):
    """
    Busca un evento por su ID.
    """
    event = database.query(Event).filter(Event.id == event_id).first()
    if event:
        sync_event_status_and_capacity(database, event)
        database.commit()
    return event


def get_all_events(
    database: Session,
    event_type: str = None,
    modality: str = None,
    search: str = None,
    order_by_date: bool = True,
    include_expired: bool = False,
    created_by: int = None,
    exclude_creator: int = None
):
    """
    Obtiene la lista de eventos aplicando filtros dinámicos (tipo, modalidad, buscador).
    """
    query = database.query(Event)

    if created_by:
        query = query.filter(Event.created_by == created_by)
    if exclude_creator:
        query = query.filter(Event.created_by != exclude_creator)

    if event_type:
        query = query.filter(Event.event_type == event_type)
    if modality:
        query = query.filter(Event.modality == modality)
    if search:
        search_filter = f"%{search}%"
        query = query.filter(
            or_(
                Event.name.ilike(search_filter),
                Event.description.ilike(search_filter),
                Event.location.ilike(search_filter)
            )
        )

    if order_by_date:
        query = query.order_by(Event.start_datetime.asc())

    events = query.all()
    now_utc = datetime.now(timezone.utc)
    
    # Optimizamos eliminando la consulta N+1.
    # El status 'finished' se calcula dinámicamente al vuelo para la respuesta.
    active_events = []
    for event in events:
        start_dt = event.start_datetime
        if start_dt.tzinfo is None:
            # Asumimos que si no tiene timezone, se creó en la zona horaria local del servidor/usuario.
            # Lo comparamos con el 'ahora' local (naive)
            now_compare = datetime.now()
        else:
            # Si tiene timezone, comparamos con UTC
            now_compare = now_utc
            
        end_dt = event.end_datetime
        if end_dt is not None:
            is_expired = end_dt <= now_compare
        else:
            is_expired = start_dt <= now_compare

        if is_expired and event.status not in ["cancelled", "finished"]:
            event.status = "finished"
            
        if event.status == "cancelled":
            continue
            
        if not include_expired:
            if event.status != "finished":
                active_events.append(event)
        else:
            active_events.append(event)

    # Retornamos sin hacer database.commit() porque es una operacion de solo lectura
    return active_events


def create_event(
    database: Session,
    created_by: int,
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
    Crea un nuevo evento en la base de datos.
    """
    event = Event(
        created_by=created_by,
        name=name.strip(),
        description=description.strip() if description else None,
        event_type=event_type,
        modality=modality,
        location=location.strip() if location else None,
        start_datetime=start_datetime,
        end_datetime=end_datetime,
        total_capacity=total_capacity,
        available_capacity=total_capacity,
        status="available",
        created_at=datetime.now(timezone.utc)
    )
    database.add(event)
    database.commit()
    database.refresh(event)
    return event


def update_event_db(
    database: Session,
    event: Event,
    name: str,
    description: str,
    event_type: str,
    modality: str,
    location: str,
    start_datetime: datetime,
    end_datetime: datetime,
    total_capacity: int,
    available_capacity: int,
    status: str,
    updated_by: int
):
    """
    Actualiza la información de un evento existente en la base de datos.
    """
    event.name = name.strip()
    event.description = description.strip() if description else None
    event.event_type = event_type
    event.modality = modality
    event.location = location.strip() if location else None
    event.start_datetime = start_datetime
    event.end_datetime = end_datetime
    event.total_capacity = total_capacity
    event.available_capacity = available_capacity
    event.status = status
    event.updated_by = updated_by
    event.updated_at = datetime.now(timezone.utc)

    database.commit()
    database.refresh(event)
    return event
