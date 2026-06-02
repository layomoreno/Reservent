import random
import string
from datetime import datetime, timezone
from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.event import Event
from app.models.reservation import Reservation
from app.models.simulated_payment import SimulatedPayment
from app.models.ticket import Ticket
from app.models.ticket_validation import TicketValidation
from app.models.user import User
from app.repositories.reservation_repository import (
    create_reservation,
    get_reservation_by_id,
    update_reservation_status,
    create_simulated_payment,
    create_ticket,
    get_ticket_by_code,
    update_ticket_status,
    create_ticket_validation
)
from app.services.mail_service import send_ticket_email


def create_new_reservation(database: Session, user_id: int, event_id: int, quantity: int):
    """
    Crea una reserva pendiente si hay cupos suficientes disponibles (RF_09, RF_12).
    """
    if quantity <= 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="La cantidad de entradas debe ser mayor a cero"
        )

    # Validar existencia del evento
    event = database.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="El evento seleccionado no existe"
        )

    if event.created_by == user_id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Este evento fue creado por ti. No puedes comprar entradas para tus propios eventos."
        )

    # Validar estado del evento
    if event.status not in ["available", "sold_out"]:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="El evento ya ha finalizado o ha sido cancelado y no admite nuevas reservas"
        )

    # Validar disponibilidad real en tiempo real (RF_12)
    if event.available_capacity < quantity:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No hay cupos suficientes disponibles"
        )

    return create_reservation(database, user_id, event_id, quantity)


def process_simulated_payment(
    database: Session,
    reservation_id: int,
    user_id: int,
    holder_name: str,
    card_number: str = None,
    wompi_card_token: str = None,
    wompi_acceptance_token: str = None,
    customer_email: str = None,
):
    """
    Procesa el pago de una reserva.
    - Si se recibe wompi_card_token: realiza un pago REAL via Wompi API.
    - Si el evento es gratuito o no hay token: confirma directamente sin pago.
    Siempre reduce cupos de forma transaccional (RF_10, RF_12, RF_16).
    """
    reservation = get_reservation_by_id(database, reservation_id)
    if not reservation:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Reserva no encontrada"
        )

    if reservation.user_id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="No tiene permisos para procesar esta reserva"
        )

    if reservation.status != "pending_payment":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"La reserva no se encuentra en estado pendiente de pago (Estado actual: {reservation.status})"
        )

    # Adquirir un bloqueo transaccional sobre el evento para evitar condiciones de carrera (RF_12)
    if "sqlite" in str(database.bind.url).lower():
        event = database.query(Event).filter(Event.id == reservation.event_id).first()
    else:
        event = database.query(Event).filter(Event.id == reservation.event_id).with_for_update().first()

    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="El evento asociado a la reserva ya no existe"
        )

    # Verificar cupo real final (RF_12)
    if event.available_capacity < reservation.quantity:
        update_reservation_status(database, reservation, "rejected")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No hay cupos suficientes disponibles para completar esta reserva"
        )

    # Obtener el precio real desde la descripción del evento usando el delimitador |||
    def parse_price_from_description(desc: str) -> float:
        if not desc:
            return 0.0
        parts = desc.split("|||")
        if len(parts) >= 3:
            try:
                price_str = parts[2].strip()
                return float(price_str) if price_str else 0.0
            except ValueError:
                return 0.0
        return 0.0

    unit_price = parse_price_from_description(event.description or "")
    is_free = unit_price <= 0

    amount = unit_price * reservation.quantity

    # ────────────────────────────────────────────────────────────────────────
    # DECISION: pago real via Wompi o gratuito
    # ────────────────────────────────────────────────────────────────────────
    wompi_transaction_id = None
    wompi_status_value = None

    if is_free:
        # Evento gratuito → confirmar directamente sin pago
        payment_result = "approved"
        masked_card = "GRATIS"
        # Fallback de amount para registro
        amount = 0.0
    elif wompi_card_token:
        # ── Pago real via Wompi ───────────────────────────────────────────
        try:
            from app.utils.wompi import create_card_transaction, get_acceptance_token
            import uuid

            # Si no viene acceptance_token del frontend, obtenerlo desde backend
            final_acceptance_token = wompi_acceptance_token
            if not final_acceptance_token:
                final_acceptance_token = get_acceptance_token()

            # Convertir monto a centavos COP (Wompi requiere centavos)
            amount_in_cents = int(round(amount * 100))
            if amount_in_cents < 100:
                # Mínimo Wompi: 100 centavos = $1 COP
                amount_in_cents = 100

            # Referencia única
            reference = f"RSV-{reservation_id}-{uuid.uuid4().hex[:8].upper()}"

            txn = create_card_transaction(
                card_token=wompi_card_token,
                acceptance_token=final_acceptance_token,
                amount_in_cents=amount_in_cents,
                currency="COP",
                customer_email=customer_email or f"user{user_id}@reservent.co",
                holder_name=holder_name,
                reference=reference,
                installments=1,
            )

            wompi_transaction_id = str(txn.get("id", ""))
            wompi_status_value = txn.get("status", "ERROR")  # APPROVED / DECLINED / PENDING / ERROR

            if wompi_status_value == "APPROVED":
                payment_result = "approved"
            elif wompi_status_value == "DECLINED":
                payment_result = "rejected"
            else:
                # PENDING / ERROR → rechazar conservadoramente
                payment_result = "rejected"

        except Exception as exc:
            print(f"[Wompi ERROR] {exc}")
            # Si Wompi falla, rechazar el pago con mensaje claro
            payment_result = "rejected"
            wompi_status_value = "ERROR"
        
        # Enmascarar el token (nunca guardamos el token completo)
        masked_card = f"Wompi Card Token ***{wompi_card_token[-6:]}"

    else:
        # Fallback: pago simulado legacy (sin token Wompi)
        clean_card = (card_number or "0000000000000000").replace(" ", "")
        masked_card = f"**** **** **** {clean_card[-4:]}" if len(clean_card) >= 4 else "****"
        # Regla de rechazo simulada clásica
        payment_result = "rejected" if clean_card.endswith("9999") else "approved"

    # Registrar el pago en base de datos
    payment = create_simulated_payment(
        database=database,
        reservation_id=reservation_id,
        holder_name=holder_name,
        masked_card_number=masked_card,
        amount=amount,
        result=payment_result,
        wompi_transaction_id=wompi_transaction_id,
        wompi_status=wompi_status_value,
    )

    if payment_result == "rejected":
        update_reservation_status(database, reservation, "rejected")
        msg = "El pago fue rechazado por Wompi" if wompi_card_token else "El pago simulado fue rechazado por la entidad bancaria"
        return {
            "payment": payment,
            "reservation": reservation,
            "ticket": None,
            "message": msg
        }

    # Si es aprobado:
    # 1. Confirmar la reserva
    update_reservation_status(database, reservation, "confirmed")

    # 2. Descontar los cupos
    event.available_capacity -= reservation.quantity
    if event.available_capacity <= 0:
        event.available_capacity = 0
        event.status = "sold_out"

    # 3. Generar Ticket Digital (RF_16)
    import uuid
    ticket_code = f"RSV-{str(uuid.uuid4()).upper()}"

    # Crear el ticket en la base de datos primero para tener el id del ticket
    ticket = create_ticket(
        database=database,
        reservation_id=reservation_id,
        ticket_code=ticket_code,
        user_id=user_id,
        qr_code_url=None
    )
    database.flush()

    # Generar código QR real codificado en Base64 PNG conteniendo toda la metadata del ticket
    qr_base64 = None
    try:
        import qrcode
        import io
        import base64
        import json

        # Build structural JSON payload for the QR scanner
        qr_payload = {
            "ticketId": ticket.id,
            "eventId": event.id,
            "userId": user_id,
            "validationCode": ticket.ticket_code,
            "status": ticket.status,
            "timestamp": ticket.generated_at.isoformat() if hasattr(ticket.generated_at, "isoformat") else str(ticket.generated_at)
        }
        qr_string = json.dumps(qr_payload)

        qr = qrcode.QRCode(version=1, box_size=10, border=4)
        qr.add_data(qr_string)
        qr.make(fit=True)
        img = qr.make_image(fill_color="black", back_color="white")
        buf = io.BytesIO()
        img.save(buf, format='PNG')
        qr_base64 = "data:image/png;base64," + base64.b64encode(buf.getvalue()).decode()
    except Exception as e:
        print(f"[ERROR] Error al generar código QR para el ticket: {e}")
        qr_base64 = None

    # Actualizar el URL del código QR y confirmar la persistencia
    if qr_base64:
        ticket.qr_code_url = qr_base64
    database.commit()

    # Enviar el ticket electronico al correo registrado del usuario. Si el SMTP
    # no está configurado, queda en outbox local para ambiente de desarrollo.
    try:
        user = database.query(User).filter(User.id == user_id).first()
        recipient_email = customer_email or (user.email if user else None)
        recipient_name = user.name if user else holder_name
        if recipient_email:
            send_ticket_email(
                to_email=recipient_email,
                user_name=recipient_name,
                event=event,
                reservation=reservation,
                ticket=ticket,
                payment=payment
            )
    except Exception as exc:
        print(f"[MAIL ERROR] No se pudo preparar el correo del ticket {ticket_code}: {exc}")

    print(
        f"[AUDIT] Pago aprobado: Reserva {reservation.id} | "
        f"Cupos restantes: {event.available_capacity} | "
        f"Ticket: {ticket_code} | "
        f"Wompi ID: {wompi_transaction_id or 'N/A'}"
    )

    from app.core.event_bus import event_bus
    # Disparar evento de forma síncrona
    event_bus.publish_sync(
        "TICKET_PURCHASED",
        user_id=user_id,
        event_name=event.name,
        quantity=reservation.quantity
    )

    return {
        "payment": payment,
        "reservation": reservation,
        "ticket": ticket,
        "message": "Reserva confirmada correctamente"
    }


def validate_ticket_by_code(database: Session, ticket_code: str, admin_user_id: int):
    """
    Valida un ticket digital y lo marca como usado si es válido (RF_17).
    """
    import json
    parsed_code = ticket_code.strip()
    
    # If the code passed is a JSON string (e.g. from scanning a modern QR),
    # parse the JSON and extract the validationCode field.
    if parsed_code.startswith("{") and parsed_code.endswith("}"):
        try:
            data = json.loads(parsed_code)
            if isinstance(data, dict) and "validationCode" in data:
                parsed_code = data["validationCode"]
        except Exception:
            pass

    # Adquirir un bloqueo transaccional sobre el ticket para evitar que
    # dos escaneos simultáneos marquen el mismo ticket como válido.
    if "sqlite" in str(database.bind.url).lower():
        ticket = get_ticket_by_code(database, parsed_code)
    else:
        from app.models.ticket import Ticket
        ticket = database.query(Ticket).filter(Ticket.ticket_code == parsed_code).with_for_update().first()
        if ticket:
            # Cargar relaciones manualmente mientras la sesión está activa y bloqueada,
            # evitando JOINs no permitidos con FOR UPDATE en PostgreSQL.
            _ = ticket.reservation.event if ticket.reservation else None
            _ = ticket.user

    if not ticket:
        # Registrar y publicar alerta de validación fallida (Observer Pattern)
        from app.core.event_bus import event_bus
        event_bus.publish_sync(
            "TICKET_VALIDATED",
            admin_id=admin_user_id,
            ticket_code=parsed_code,
            status="invalid"
        )
        return {
            "valid": False,
            "status": "invalid",
            "message": "Ticket inválido. El código no está registrado en el sistema.",
            "ticket": None
        }

    # Obtener el usuario validador para verificar su rol
    validator = database.query(User).filter(User.id == admin_user_id).first()
    is_admin = validator and validator.role.lower() == "admin"

    # Verificar que el validador es el creador del evento o un administrador de la plataforma
    if ticket.reservation.event.created_by != admin_user_id and not is_admin:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="No tienes permiso para validar tickets de un evento que no creaste."
        )

    # Verificar estado
    if ticket.status == "cancelled":
        create_ticket_validation(
            database=database,
            ticket_id=ticket.id,
            validated_by=admin_user_id,
            validation_result="invalid",
            notes="Intento de validar un ticket cancelado"
        )
        # Publicar evento (Observer Pattern)
        from app.core.event_bus import event_bus
        event_bus.publish_sync(
            "TICKET_VALIDATED",
            admin_id=admin_user_id,
            ticket_code=ticket.ticket_code,
            status="invalid"
        )
        return {
            "valid": False,
            "status": "cancelled",
            "message": "Ticket inválido. Este ticket ha sido cancelado.",
            "ticket": ticket
        }

    if ticket.status == "used":
        create_ticket_validation(
            database=database,
            ticket_id=ticket.id,
            validated_by=admin_user_id,
            validation_result="already_used",
            notes=f"Intento de re-validación. Ya usado el {ticket.used_at}"
        )
        # Publicar evento (Observer Pattern)
        from app.core.event_bus import event_bus
        event_bus.publish_sync(
            "TICKET_VALIDATED",
            admin_id=admin_user_id,
            ticket_code=ticket.ticket_code,
            status="invalid"
        )
        return {
            "valid": False,
            "status": "already_used",
            "message": "Este ticket ya fue utilizado anteriormente.",
            "ticket": ticket
        }

    if ticket.status == "active":
        # Validar que el evento ya haya iniciado (restricción temporal obligatoria)
        event_start = ticket.reservation.event.start_datetime
        now = datetime.now(timezone.utc)
        
        # Asegurar que ambas fechas tengan (o no tengan) zona horaria para poder compararlas
        if event_start.tzinfo is None:
            event_start = event_start.replace(tzinfo=timezone.utc)
            
        if now < event_start:
            return {
                "valid": False,
                "status": "not_started",
                "message": "Este evento aún no ha iniciado.",
                "ticket": ticket
            }

        # Marcar como usado
        update_ticket_status(database, ticket, "used", used_at=now)
        
        # Registrar validación
        create_ticket_validation(
            database=database,
            ticket_id=ticket.id,
            validated_by=admin_user_id,
            validation_result="valid",
            notes="Validación exitosa en control de acceso"
        )
        
        # Publicar evento (Observer Pattern)
        from app.core.event_bus import event_bus
        event_bus.publish_sync(
            "TICKET_VALIDATED",
            admin_id=admin_user_id,
            ticket_code=ticket.ticket_code,
            status="valid"
        )
        
        return {
            "valid": True,
            "status": "used",
            "message": "Ticket válido. ¡Acceso concedido con éxito!",
            "ticket": ticket
        }
