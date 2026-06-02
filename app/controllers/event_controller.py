from typing import List, Optional
from fastapi import APIRouter, Depends, status, HTTPException, Query

from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database import get_database
from app.schemas.event import EventCreate, EventUpdate, EventResponse, EventAdminStatsResponse, EventBuyerResponse
from app.models.user import User
from app.models.reservation import Reservation
from app.models.ticket import Ticket
from app.models.ticket_validation import TicketValidation
from app.models.simulated_payment import SimulatedPayment
from app.utils.security import get_current_user
from app.repositories.event_repository import get_all_events, get_event_by_id
from app.services.event_service import create_new_event, update_existing_event


router = APIRouter(
    prefix="/api/events",
    tags=["Eventos - Módulo 2"]
)


def require_admin(current_user: User = Depends(get_current_user)):
    """
    Dependencia para exigir rol de administrador.
    """
    if current_user.role.lower() != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Operación no permitida. Se requieren privilegios de administrador."
        )
    return current_user


@router.post(
    "",
    response_model=EventResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Crear evento o servicio reservable (RF_05)"
)
def create_event_endpoint(
    event_data: EventCreate,
    current_user: User = Depends(get_current_user),
    database: Session = Depends(get_database)
):
    """
    Permite a los creadores de eventos crear nuevos eventos o servicios.
    Valida la fecha de inicio futura y el cupo mayor a cero.
    """
    return create_new_event(
        database=database,
        user_id=current_user.id,
        name=event_data.name,
        description=event_data.description,
        event_type=event_data.event_type,
        modality=event_data.modality,
        location=event_data.location,
        start_datetime=event_data.start_datetime,
        end_datetime=event_data.end_datetime,
        total_capacity=event_data.total_capacity
    )


@router.put(
    "/{event_id}",
    response_model=EventResponse,
    summary="Editar evento con restricciones (RF_06)"
)
def update_event_endpoint(
    event_id: int,
    event_data: EventUpdate,
    current_user: User = Depends(get_current_user),
    database: Session = Depends(get_database)
):
    """
    Permite editar eventos no iniciados y valida que no se disminuya
    el cupo por debajo de las reservas ya confirmadas.
    """
    return update_existing_event(
        database=database,
        event_id=event_id,
        user_id=current_user.id,
        name=event_data.name,
        description=event_data.description,
        event_type=event_data.event_type,
        modality=event_data.modality,
        location=event_data.location,
        start_datetime=event_data.start_datetime,
        end_datetime=event_data.end_datetime,
        total_capacity=event_data.total_capacity,
        status_str=event_data.status
    )


@router.get(
    "",
    response_model=List[EventResponse],
    summary="Listar eventos disponibles (RF_07)"
)
def list_events_endpoint(
    event_type: Optional[str] = None,
    modality: Optional[str] = None,
    search: Optional[str] = None,
    include_expired: Optional[bool] = False,
    created_by: Optional[int] = None,
    exclude_creator: Optional[int] = None,
    database: Session = Depends(get_database)
):
    """
    Listado público de eventos. Admite filtros dinámicos (tipo, modalidad y buscador).
    Ordenado por fecha de inicio más próxima.
    """
    return get_all_events(
        database=database,
        event_type=event_type,
        modality=modality,
        search=search,
        order_by_date=True,
        include_expired=include_expired,
        created_by=created_by,
        exclude_creator=exclude_creator
    )


@router.get(
    "/{event_id}",
    response_model=EventResponse,
    summary="Obtener detalles de un evento"
)
def get_event_endpoint(
    event_id: int,
    database: Session = Depends(get_database)
):
    """
    Retorna los detalles de un evento específico.
    """
    event = get_event_by_id(database, event_id)
    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="El evento especificado no existe"
        )
    return event


@router.delete(
    "/{event_id}",
    summary="Cancelar evento sin reservas confirmadas (RF_08)"
)
def cancel_event_endpoint(
    event_id: int,
    current_user: User = Depends(get_current_user),
    database: Session = Depends(get_database)
):
    """
    Permite a los creadores cancelar un evento o servicio reservable (RF_08).
    Valida que no existan reservas confirmadas.
    """
    from app.services.event_service import cancel_event_service
    return cancel_event_service(database=database, event_id=event_id, user_id=current_user.id)


@router.get(
    "/{event_id}/admin-stats",
    response_model=EventAdminStatsResponse,
    summary="Obtener estadísticas de administración del evento"
)
def get_event_admin_stats(
    event_id: int,
    current_user: User = Depends(get_current_user),
    database: Session = Depends(get_database)
):
    """
    Retorna las estadísticas en tiempo real del evento especificado.
    Solo accesible para el creador del evento.
    """
    event = get_event_by_id(database, event_id)
    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="El evento especificado no existe"
        )
    
    if event.created_by != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="No tienes permisos para acceder a las estadísticas de este evento"
        )
        
    # Tickets vendidos
    tickets_sold = database.query(func.sum(Reservation.quantity)).filter(
        Reservation.event_id == event_id,
        Reservation.status == "confirmed"
    ).scalar() or 0
    
    # Porcentaje ocupado
    occupancy_percentage = (tickets_sold / event.total_capacity * 100) if event.total_capacity > 0 else 0.0
    
    # Reservas pendientes
    pending_reservations_count = database.query(Reservation).filter(
        Reservation.event_id == event_id,
        Reservation.status == "pending_payment"
    ).count()
    
    # Reservas confirmadas
    confirmed_reservations_count = database.query(Reservation).filter(
        Reservation.event_id == event_id,
        Reservation.status == "confirmed"
    ).count()
    
    # Ingresos generados
    revenue = database.query(func.sum(SimulatedPayment.amount)).join(Reservation).filter(
        Reservation.event_id == event_id,
        Reservation.status == "confirmed",
        SimulatedPayment.result == "approved"
    ).scalar() or 0.0
    
    # Validaciones realizadas
    validations_count = database.query(TicketValidation).join(Ticket).join(Reservation).filter(
        Reservation.event_id == event_id,
        TicketValidation.validation_result == "valid"
    ).count()
    
    return {
        "total_capacity": event.total_capacity,
        "available_capacity": event.available_capacity,
        "tickets_sold": tickets_sold,
        "occupancy_percentage": occupancy_percentage,
        "start_datetime": event.start_datetime,
        "status": event.status,
        "pending_reservations_count": pending_reservations_count,
        "confirmed_reservations_count": confirmed_reservations_count,
        "revenue": float(revenue),
        "validations_count": validations_count
    }


@router.get(
    "/{event_id}/buyers",
    response_model=List[EventBuyerResponse],
    summary="Listar compradores del evento"
)
def get_event_buyers(
    event_id: int,
    limit: Optional[int] = Query(None, description="Límite de paginación"),
    offset: Optional[int] = Query(None, description="Desplazamiento de paginación"),
    current_user: User = Depends(get_current_user),
    database: Session = Depends(get_database)
):
    """
    Retorna la lista de compradores de un evento.
    Solo accesible para el creador del evento.
    """
    event = get_event_by_id(database, event_id)
    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="El evento especificado no existe"
        )
    
    if event.created_by != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="No tienes permisos para ver los compradores de este evento"
        )
        
    from sqlalchemy.orm import joinedload
    
    query = database.query(Ticket).options(
        joinedload(Ticket.user),
        joinedload(Ticket.reservation)
    ).join(Reservation).filter(
        Reservation.event_id == event_id
    ).order_by(Ticket.generated_at.desc())
    
    if offset is not None:
        query = query.offset(offset)
    if limit is not None:
        query = query.limit(limit)
        
    tickets = query.all()
    
    results = []
    for t in tickets:
        results.append({
            "buyer_name": t.user.name,
            "buyer_email": t.user.email,
            "purchase_date": t.generated_at,
            "quantity": t.reservation.quantity,
            "ticket_status": t.status,
            "ticket_code": t.ticket_code
        })
        
    return results


@router.get(
    "/image-proxy",
    summary="Proxy de imágenes para evitar CORS (html2canvas)"
)
def image_proxy(
    url: str = Query(..., description="URL de la imagen externa a descargar")
):
    """
    Descarga una imagen externa y la sirve con cabeceras CORS de origen libre (*),
    permitiendo a html2canvas capturar el banner en alta definición sin taint.
    """
    import httpx
    from fastapi import Response
    
    try:
        headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
        }
        with httpx.Client(follow_redirects=True, timeout=10.0) as client:
            resp = client.get(url, headers=headers)
            resp.raise_for_status()
            
            content_type = resp.headers.get("content-type", "image/jpeg")
            return Response(
                content=resp.content,
                media_type=content_type,
                headers={
                    "Access-Control-Allow-Origin": "*",
                    "Cache-Control": "public, max-age=86400"
                }
            )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Error proxying image: {str(e)}"
        )


