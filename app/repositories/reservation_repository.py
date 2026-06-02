from datetime import datetime, timezone
from sqlalchemy.orm import Session

from app.models.reservation import Reservation
from app.models.simulated_payment import SimulatedPayment
from app.models.ticket import Ticket
from app.models.ticket_validation import TicketValidation


def get_reservation_by_id(database: Session, reservation_id: int):
    """
    Busca una reserva por ID.
    """
    return database.query(Reservation).filter(Reservation.id == reservation_id).first()


def get_reservations_by_user(database: Session, user_id: int):
    """
    Obtiene todas las reservas asociadas a un usuario, ordenadas por fecha de creación.
    """
    return database.query(Reservation).filter(Reservation.user_id == user_id).order_by(Reservation.created_at.desc()).all()


def create_reservation(database: Session, user_id: int, event_id: int, quantity: int):
    """
    Crea una reserva pendiente en la base de datos.
    """
    reservation = Reservation(
        user_id=user_id,
        event_id=event_id,
        quantity=quantity,
        status="pending_payment",
        created_at=datetime.now(timezone.utc)
    )
    database.add(reservation)
    database.commit()
    database.refresh(reservation)
    return reservation


def update_reservation_status(database: Session, reservation: Reservation, status: str):
    """
    Actualiza el estado de una reserva (e.g. 'confirmed', 'rejected').
    """
    reservation.status = status
    reservation.updated_at = datetime.now(timezone.utc)
    database.commit()
    database.refresh(reservation)
    return reservation


def create_simulated_payment(
    database: Session,
    reservation_id: int,
    holder_name: str,
    masked_card_number: str,
    amount: float,
    result: str,
    wompi_transaction_id: str = None,
    wompi_status: str = None,
):
    """
    Registra el resultado de una transacción de pago (simulada o real via Wompi).
    """
    now = datetime.now(timezone.utc)
    payment = SimulatedPayment(
        reservation_id=reservation_id,
        holder_name=holder_name,
        masked_card_number=masked_card_number,
        amount=amount,
        result=result,
        wompi_transaction_id=wompi_transaction_id,
        wompi_status=wompi_status,
        processed_at=now,
        created_at=now
    )
    database.add(payment)
    database.commit()
    database.refresh(payment)
    return payment


def create_ticket(database: Session, reservation_id: int, ticket_code: str, user_id: int, qr_code_url: str = None):
    """
    Genera y guarda un ticket digital activo asociado a la reserva y al usuario.
    """
    ticket = Ticket(
        reservation_id=reservation_id,
        ticket_code=ticket_code,
        qr_code_url=qr_code_url,
        status="active",
        generated_at=datetime.now(timezone.utc),
        user_id=user_id
    )
    database.add(ticket)
    database.commit()
    database.refresh(ticket)
    return ticket


def get_ticket_by_code(database: Session, ticket_code: str):
    """
    Busca un ticket por su código serial único, precargando la reserva, el evento y el usuario.
    """
    from sqlalchemy.orm import joinedload
    from app.models.reservation import Reservation
    return database.query(Ticket).options(
        joinedload(Ticket.reservation).joinedload(Reservation.event),
        joinedload(Ticket.user)
    ).filter(Ticket.ticket_code == ticket_code).first()


def get_tickets_by_user(database: Session, user_id: int):
    """
    Busca todos los tickets activos o usados de un usuario, precargando la reserva, el evento y el usuario.
    """
    from sqlalchemy.orm import joinedload
    from app.models.reservation import Reservation
    return database.query(Ticket).options(
        joinedload(Ticket.reservation).joinedload(Reservation.event),
        joinedload(Ticket.user)
    ).filter(Ticket.user_id == user_id).order_by(Ticket.generated_at.desc()).all()


def update_ticket_status(database: Session, ticket: Ticket, status: str, used_at: datetime = None):
    """
    Actualiza el estado de un ticket y opcionalmente su fecha de uso.
    """
    ticket.status = status
    if used_at:
        ticket.used_at = used_at
    database.commit()
    database.refresh(ticket)
    return ticket


def create_ticket_validation(
    database: Session,
    ticket_id: int,
    validated_by: int,
    validation_result: str,
    notes: str = None
):
    """
    Crea un registro de auditoría de validación de un ticket.
    """
    validation = TicketValidation(
        ticket_id=ticket_id,
        validated_by=validated_by,
        validation_result=validation_result,
        validation_datetime=datetime.now(timezone.utc),
        notes=notes
    )
    database.add(validation)
    database.commit()
    database.refresh(validation)
    return validation
