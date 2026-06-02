from typing import List
from html import escape
from fastapi import APIRouter, Depends, status, HTTPException
from sqlalchemy.orm import Session


from app.database import get_database
from app.models.user import User
from app.utils.security import get_current_user
from app.schemas.reservation import (
    ReservationCreate,
    ReservationResponse,
    PaymentCreate,
    CheckoutConfirmResponse,
    TicketResponse,
    TicketValidationResponse
)
from app.services.reservation_service import (
    create_new_reservation,
    process_simulated_payment,
    validate_ticket_by_code
)
from app.repositories.reservation_repository import (
    get_reservations_by_user,
    get_tickets_by_user
)
from app.repositories.event_repository import get_event_by_id


router = APIRouter(
    prefix="/api",
    tags=["Reservas, Pagos y Tickets - Módulos 3 y 4"]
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
    "/reservations",
    response_model=ReservationResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Reservar entradas o cupos (RF_09)"
)
def create_reservation_endpoint(
    reservation_data: ReservationCreate,
    current_user: User = Depends(get_current_user),
    database: Session = Depends(get_database)
):
    """
    Crea una nueva reserva en estado pendiente de pago si hay cupos suficientes.
    """
    reservation = create_new_reservation(
        database=database,
        user_id=current_user.id,
        event_id=reservation_data.event_id,
        quantity=reservation_data.quantity
    )
    
    # Llenar la relación de evento para el response schema
    event = get_event_by_id(database, reservation.event_id)
    reservation.event = event
    return reservation


@router.post(
    "/reservations/{reservation_id}/pay",
    response_model=CheckoutConfirmResponse,
    summary="Confirmar reserva con pago simulado (RF_10, RF_12, RF_16)"
)
def pay_reservation_endpoint(
    reservation_id: int,
    payment_data: PaymentCreate,
    current_user: User = Depends(get_current_user),
    database: Session = Depends(get_database)
):
    """
    Simula una pasarela de pago para confirmar una reserva pendiente.
    Deduce cupos en tiempo real mediante un bloqueo transaccional.
    Genera un ticket digital premium con serial único si el pago es aprobado.
    """
    result = process_simulated_payment(
        database=database,
        reservation_id=reservation_id,
        user_id=current_user.id,
        holder_name=payment_data.holder_name,
        card_number=payment_data.card_number,
        wompi_card_token=payment_data.wompi_card_token,
        wompi_acceptance_token=payment_data.wompi_acceptance_token,
        customer_email=current_user.email,
    )
    
    # Llenar relación de evento para el response schema
    res_obj = result["reservation"]
    event = get_event_by_id(database, res_obj.event_id)
    res_obj.event = event
    
    return CheckoutConfirmResponse(
        payment=result["payment"],
        reservation=res_obj,
        ticket=result["ticket"],
        message=result["message"]
    )


@router.get(
    "/reservations/my",
    response_model=List[ReservationResponse],
    summary="Listar mis reservas"
)
def list_my_reservations(
    current_user: User = Depends(get_current_user),
    database: Session = Depends(get_database)
):
    """
    Obtiene todas las reservas del usuario autenticado con la información del evento asociada.
    """
    reservations = get_reservations_by_user(database, current_user.id)
    for res in reservations:
        res.event = get_event_by_id(database, res.event_id)
    return reservations


@router.get(
    "/tickets/my",
    response_model=List[TicketResponse],
    summary="Listar mis tickets digitales (RF_16)"
)
def list_my_tickets(
    current_user: User = Depends(get_current_user),
    database: Session = Depends(get_database)
):
    """
    Obtiene todos los tickets digitales activos o usados generados para el usuario autenticado.
    """
    return get_tickets_by_user(database, current_user.id)


@router.post(
    "/tickets/{ticket_code}/validate",
    response_model=TicketValidationResponse,
    summary="Validar ticket digital (RF_17)"
)
def validate_ticket_endpoint(
    ticket_code: str,
    current_user: User = Depends(get_current_user),
    database: Session = Depends(get_database)
):
    """
    Módulo del validador de accesos. Escanea o digita el serial de un ticket
    y lo marca como usado si es válido. Evita su reutilización y guarda logs.
    """
    result = validate_ticket_by_code(
        database=database,
        ticket_code=ticket_code,
        admin_user_id=current_user.id
    )
    return result


@router.get(
    "/tickets/{ticket_code}/download",
    summary="Descargar ticket digital en PDF (RF_16)"
)
def download_ticket_endpoint(
    ticket_code: str,
    database: Session = Depends(get_database)
):
    """
    Sirve una página premium que genera y descarga automáticamente el ticket PDF
    en alta resolución y en dos páginas separadas (frente y reverso),
    preservando el diseño idéntico de la web.
    """
    import json
    import urllib.parse
    from fastapi.responses import HTMLResponse
    from app.models.ticket import Ticket
    from app.models.reservation import Reservation
    
    ticket = database.query(Ticket).filter(Ticket.ticket_code == ticket_code).first()
    if not ticket:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Ticket no encontrado"
        )
    
    reservation = database.query(Reservation).filter(Reservation.id == ticket.reservation_id).first()
    event = get_event_by_id(database, reservation.event_id) if reservation else None
    
    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Evento no encontrado"
        )
        
    def format_datetime_es(dt):
        if not dt:
            return ""
        months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']
        hour = dt.hour
        ampm = "PM" if hour >= 12 else "AM"
        hour = hour % 12
        if hour == 0:
            hour = 12
        return f"{dt.day} {months[dt.month - 1]} {dt.year} • {hour}:{dt.minute:02d} {ampm}"

    event_name = event.name
    event_location = event.location
    event_date = format_datetime_es(event.start_datetime) if event.start_datetime else "Fecha por confirmar"
    formatted_generated_at = format_datetime_es(ticket.generated_at)
    formatted_used_at = format_datetime_es(ticket.used_at) if ticket.used_at else ""
    
    # Parse event banner
    banner_url = ""
    event_description = event.description or ""
    if event_description:
        parts = event_description.split("|||")
        if len(parts) > 1:
            banner_url = parts[1].strip()
            
    # Format ticket codes
    short_serial = ticket_code[:8].upper()
    
    # QR Payload
    qr_payload = {
        "ticketId": ticket.id,
        "eventId": event.id,
        "userId": ticket.user_id,
        "validationCode": ticket_code,
        "status": ticket.status,
        "timestamp": str(ticket.generated_at)
    }
    
    qr_payload_json = json.dumps(qr_payload)
    
    # Generate real local QR Base64 on the fly if not set as Base64
    qr_code_url = ticket.qr_code_url
    if not qr_code_url or not qr_code_url.startswith("data:image"):
        try:
            import qrcode
            import io
            import base64
            qr = qrcode.QRCode(version=1, box_size=10, border=4)
            qr.add_data(qr_payload_json)
            qr.make(fit=True)
            img = qr.make_image(fill_color="black", back_color="white")
            buf = io.BytesIO()
            img.save(buf, format='PNG')
            qr_code_url = "data:image/png;base64," + base64.b64encode(buf.getvalue()).decode()
        except Exception as e:
            print(f"[ERROR] On-the-fly QR code generation failed: {e}")
            qr_code_url = f"https://api.qrserver.com/v1/create-qr-code/?size=200x200&data={urllib.parse.quote(qr_payload_json)}"

    # Status styling
    status_label = ticket.status.upper()
    status_color = "#10b981"
    status_badge_bg = "rgba(16, 185, 129, 0.08)"
    status_badge_border = "rgba(16, 185, 129, 0.3)"
    if ticket.status.lower() == "used":
        status_color = "#94a3b8"
        status_badge_bg = "rgba(148, 163, 184, 0.08)"
        status_badge_border = "rgba(148, 163, 184, 0.3)"
    elif ticket.status.lower() == "cancelled":
        status_color = "#ef4444"
        status_badge_bg = "rgba(239, 68, 68, 0.08)"
        status_badge_border = "rgba(239, 68, 68, 0.3)"

    html_content = f"""<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Descargando tu Ticket - Reservent</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap">
  <style>
    :root {{
      --primary: #9f55ff;
      --primary-glow: rgba(159, 85, 255, 0.4);
      --bg-dark: #030408;
      --text-main: #ffffff;
      --text-muted: #94a3b8;
    }}
    
    body {{
      margin: 0;
      padding: 0;
      background-color: var(--bg-dark);
      color: var(--text-main);
      font-family: 'Outfit', -apple-system, sans-serif;
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      overflow: hidden;
      background-image: 
        radial-gradient(circle at top left, #120b29 0%, #030408 50%), 
        radial-gradient(circle at bottom right, #091026 0%, #030408 50%);
    }}
    
    .loader-container {{
      text-align: center;
      padding: 40px;
      background: rgba(10, 13, 22, 0.8);
      border: 1px solid rgba(159, 85, 255, 0.25);
      border-radius: 28px;
      box-shadow: 0 25px 55px rgba(0, 0, 0, 0.5), 0 0 35px rgba(159, 85, 255, 0.08);
      backdrop-filter: blur(12px);
      width: 100%;
      max-width: 440px;
      box-sizing: border-box;
      animation: premiumFadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
    }}
    
    .loader {{
      width: 54px;
      height: 54px;
      border: 4px solid rgba(159, 85, 255, 0.15);
      border-top: 4px solid var(--primary);
      border-radius: 50%;
      margin: 0 auto 24px;
      animation: spin 1s cubic-bezier(0.55, 0.15, 0.45, 0.85) infinite;
      box-shadow: 0 0 15px var(--primary-glow);
    }}
    
    .success-icon {{
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      box-shadow: 0 0 25px rgba(16, 185, 129, 0.35);
      color: #ffffff;
      font-size: 26px;
      font-weight: 700;
      line-height: 56px;
      text-align: center;
      margin: 0 auto 24px;
      display: none;
      animation: scaleUp 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) both;
    }}
    
    .btn-action {{
      display: inline-block;
      margin-top: 24px;
      padding: 12px 28px;
      background: linear-gradient(90deg, #7c3aed 0%, #06b6d4 100%);
      border: none;
      border-radius: 12px;
      color: #ffffff;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      text-decoration: none;
      box-shadow: 0 8px 24px rgba(124, 58, 237, 0.25);
      transition: transform 0.2s, box-shadow 0.2s;
    }}
    .btn-action:hover {{
      transform: translateY(-2px);
      box-shadow: 0 10px 28px rgba(124, 58, 237, 0.35);
    }}
    
    @keyframes spin {{
      0% {{ transform: rotate(0deg); }}
      100% {{ transform: rotate(360deg); }}
    }}
    
    @keyframes scaleUp {{
      0% {{ transform: scale(0.5); opacity: 0; }}
      100% {{ transform: scale(1); opacity: 1; }}
    }}
    
    @keyframes premiumFadeInUp {{
      0% {{ transform: translateY(20px); opacity: 0; }}
      100% {{ transform: translateY(0); opacity: 1; }}
    }}

    /* Estilos del Ticket en el Canvas */
    .ticket-card-face,
    .ticket-brand,
    .ticket-title,
    .ticket-info-value,
    .ticket-info-label,
    .ticket-status-badge,
    .uuid-value,
    .uuid-label {
      font-family: 'Outfit', -apple-system, sans-serif !important;
    }
    .ticket-card-wrapper {{
      width: 330px;
      height: 580px;
      position: relative;
    }}
    .ticket-card-face {{
      width: 100%;
      height: 100%;
      border-radius: 24px;
      border: 1px solid rgba(159, 85, 255, 0.25);
      background: linear-gradient(135deg, rgba(16, 19, 35, 0.95) 0%, rgba(8, 10, 18, 0.99) 100%);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      box-sizing: border-box;
    }}
    .ticket-card-content {{
      padding: 1.35rem 1.65rem 1.75rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      flex-grow: 1;
      width: 100%;
      height: calc(100% - 120px);
      position: relative;
      z-index: 2;
      box-sizing: border-box;
    }}
    .ticket-card-back .ticket-card-content {{
      height: 100%;
      padding: 2.25rem 2rem 2.5rem;
    }}
    .ticket-banner-header {{
      height: 120px;
      width: 100%;
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      background-size: cover;
      background-position: center;
      flex-shrink: 0;
    }}
    .ticket-banner-header.has-image::after {{
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(to bottom, rgba(0, 0, 0, 0.05) 0%, rgba(0, 0, 0, 0.58) 100%);
    }}
    .ticket-banner-header.default-banner {{
      background: linear-gradient(135deg, #4f46e5 0%, #a855f7 50%, #06b6d4 100%);
    }}
    .ticket-header {{
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px dashed rgba(159, 85, 255, 0.2);
      padding-bottom: 1.25rem;
      margin-bottom: 1.5rem;
      width: 100%;
      box-sizing: border-box;
    }}
    .ticket-brand {{
      font-size: 1.2rem;
      font-weight: 800;
      color: #ffffff;
      letter-spacing: -0.02em;
    }}
    .ticket-dot {{
      color: #8b5cf6;
    }}
    .ticket-status-badge {{
      font-size: 0.68rem;
      font-weight: 700;
      padding: 0.25rem 0.65rem;
      border-radius: 99px;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      text-transform: uppercase;
    }}
    .ticket-body {{
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      flex-grow: 1;
      gap: 1.25rem;
      width: 100%;
      box-sizing: border-box;
    }}
    .ticket-title {{
      font-size: 1.15rem;
      font-weight: 800;
      color: #ffffff;
      line-height: 1.25;
      margin: 0;
      letter-spacing: -0.01em;
      text-align: left;
      text-transform: uppercase;
    }}
    .ticket-info {{
      display: flex;
      flex-direction: column;
      gap: 1.15rem;
      width: 100%;
    }}
    .ticket-info-item {{
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
    }}
    .ticket-info-icon {{
      display: flex;
      align-items: center;
      justify-content: center;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: rgba(168, 85, 247, 0.08);
      border: 1px solid rgba(168, 85, 247, 0.2);
      color: #8b5cf6;
      flex-shrink: 0;
      font-size: 14px;
    }}
    .ticket-info-texts {{
      display: flex;
      flex-direction: column;
      gap: 2px;
      text-align: left;
    }}
    .ticket-info-label {{
      font-size: 0.62rem;
      font-weight: 700;
      letter-spacing: 0.05em;
      color: #94a3b8;
      text-transform: uppercase;
    }}
    .ticket-info-value {{
      font-size: 0.85rem;
      font-weight: 600;
      color: #ffffff;
    }}
    .serial-highlight {{
      color: #8b5cf6 !important;
      font-weight: 700 !important;
    }}
    .ticket-footer-front, .ticket-footer-back {{
      margin-top: auto;
      padding-top: 1.25rem;
      border-top: 1px dashed rgba(159, 85, 255, 0.2);
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      box-sizing: border-box;
    }}
    .ticket-flip-hint {{
      font-size: 0.8rem;
      font-weight: 600;
      color: #94a3b8;
      display: flex;
      align-items: center;
      gap: 6px;
    }}
    .ticket-back-content {{
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      flex-grow: 1;
      justify-content: center;
      align-items: center;
      width: 100%;
      box-sizing: border-box;
    }}
    .ticket-qr-container {{
      padding: 12px;
      background: #ffffff;
      border-radius: 16px;
      display: flex;
      justify-content: center;
      align-items: center;
      box-shadow: 0 10px 30px rgba(0,0,0,0.15);
    }}
    .ticket-qr-container img {{
      width: 140px;
      height: 140px;
      display: block;
    }}
    .ticket-barcode-container {{
      padding: 10px 14px;
      background: #ffffff;
      border-radius: 12px;
      display: flex;
      justify-content: center;
      align-items: center;
      box-shadow: 0 10px 30px rgba(0,0,0,0.15);
      width: 100%;
      max-width: 230px;
      box-sizing: border-box;
    }}
    .ticket-uuid-display {{
      display: flex;
      flex-direction: column;
      gap: 4px;
      text-align: center;
    }}
    .uuid-label {{
      font-size: 0.6rem;
      font-weight: 700;
      letter-spacing: 0.05em;
      color: #94a3b8;
    }}
    .uuid-value {{
      font-size: 0.65rem;
      font-weight: 700;
      color: #cbd5e1;
      font-family: monospace;
      letter-spacing: 0.5px;
    }}
  </style>
</head>
<body>

  <!-- Screen Content -->
  <div class="loader-container">
    <div id="loader" class="loader"></div>
    <div id="success-icon" class="success-icon">✓</div>
    <h2 id="status-title">Generando tu Ticket PDF VIP...</h2>
    <p id="status-desc">Por favor espera un momento mientras preparamos tu ticket oficial.</p>
    <button id="close-btn" class="btn-action" style="display: none;" onclick="window.close()">Cerrar Pestaña</button>
  </div>

  <!-- Offscreen Render Area (Invisible to user) -->
  <div id="capture-zone" style="position: absolute; left: -9999px; top: 0; width: 330px;">
    <!-- Front Face -->
    <div class="ticket-card-wrapper" id="pdf-card-front" style="margin-bottom: 24px;">
      <div class="ticket-card-face">
        <!-- Banner Header -->
        {f'''<div class="ticket-banner-header has-image">
            <img src="{escape(banner_url)}" crossorigin="anonymous" alt="Banner del Evento" style="width: 100%; height: 100%; object-fit: cover;">
        </div>''' if banner_url else f'''<div class="ticket-banner-header default-banner">
            <span style="font-size: 28px;">🎟️</span>
        </div>'''}
        
        <!-- Content -->
        <div class="ticket-card-content">
          <div class="ticket-header">
            <span class="ticket-brand">Reservent<span class="ticket-dot">.</span></span>
            <span class="ticket-status-badge" style="background: {status_badge_bg}; border: 1px solid {status_badge_border}; color: {status_color};">
              ● {status_label}
            </span>
          </div>
          
          <div class="ticket-body">
            <h3 class="ticket-title">{escape(event_name)}</h3>
            <div class="ticket-info">
              <div class="ticket-info-item">
                <div class="ticket-info-icon">📍</div>
                <div class="ticket-info-texts">
                  <span class="ticket-info-label">LUGAR</span>
                  <span class="ticket-info-value">{escape(event_location)}</span>
                </div>
              </div>
              <div class="ticket-info-item">
                <div class="ticket-info-icon">📅</div>
                <div class="ticket-info-texts">
                  <span class="ticket-info-label">FECHA / HORA</span>
                  <span class="ticket-info-value">{escape(event_date)}</span>
                </div>
              </div>
              <div class="ticket-info-item">
                <div class="ticket-info-icon">🎟️</div>
                <div class="ticket-info-texts">
                  <span class="ticket-info-label">SERIAL</span>
                  <span class="ticket-info-value serial-highlight">{escape(short_serial)}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div class="ticket-footer-front">
            <div class="ticket-flip-hint">🔄 Toca para ver reverso (QR)</div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Back Face -->
    <div class="ticket-card-wrapper" id="pdf-card-back">
      <div class="ticket-card-face ticket-card-back">
        <div class="ticket-card-content">
          <div class="ticket-header">
            <span class="ticket-brand">Reservent<span class="ticket-dot">.</span></span>
            <span class="ticket-status-badge" style="background: {status_badge_bg}; border: 1px solid {status_badge_border}; color: {status_color};">
              ● {status_label}
            </span>
          </div>
          
          <div class="ticket-back-content">
            <div style="font-size: 11px; font-weight: 800; color: #a78bfa; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 4px; font-family: 'Outfit', sans-serif;">CÓDIGO DE ACCESO</div>
            
            <div class="ticket-qr-container">
              <img src="{escape(qr_code_url)}" crossorigin="anonymous" alt="QR Code" style="image-rendering: pixelated;">
            </div>
            
            <div class="ticket-barcode-container" style="background:#ffffff; border-radius:12px; padding:10px 14px; display:flex; justify-content:center; align-items:center; width:100%; max-width:230px; box-sizing:border-box;">
              <canvas class="ticket-barcode-canvas" style="width:100%; height:44px; display:block;"></canvas>
            </div>
            
            <div class="ticket-uuid-display">
              <span class="uuid-label">CÓDIGO DE VALIDACIÓN</span>
              <span class="uuid-value">{escape(ticket_code)}</span>
            </div>
          </div>
          
          <div class="ticket-footer-back">
            <div style="display: flex; flex-direction: column; gap: 8px; width: 100%;">
              <div class="ticket-info-item" style="justify-content: space-between; font-size: 11px; width: 100%; display: flex; flex-direction: row; align-items: center;">
                <span style="color: #64748b; font-weight: 700; letter-spacing: 0.5px;">🕒 COMPRADO</span>
                <span style="color: #cbd5e1; font-weight: 600;">{escape(formatted_generated_at)}</span>
              </div>
              {f'''<div class="ticket-info-item" style="justify-content: space-between; font-size: 11px; width: 100%; display: flex; flex-direction: row; align-items: center; border-top: 1px solid rgba(16, 185, 129, 0.06); padding-top: 6px; margin-top: 2px;">
                <span style="color: #10b981; font-weight: 700; letter-spacing: 0.5px;">✅ ACCESO REGISTRADO</span>
                <span style="color: #10b981; font-weight: 700;">{escape(formatted_used_at)}</span>
              </div>''' if ticket.status.lower() == 'used' and formatted_used_at else ''}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Dependencies -->
  <script src="https://cdn.jsdelivr.net/npm/jsbarcode@3.11.5/dist/JsBarcode.all.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>

  <script>
    window.onload = async function() {{
      try {{
        // 1. Renderizar el Código de Barras en un Canvas para alta fidelidad de html2canvas
        const bCanvas = document.querySelector('.ticket-barcode-canvas');
        if (bCanvas) {{
          JsBarcode(bCanvas, "{ticket_code}", {{
            format: "CODE128",
            lineColor: "#090d16",
            width: 2,
            height: 44,
            displayValue: false,
            background: "#ffffff",
            margin: 0
          }});
        }}

        // 2. Esperar asentamiento de imágenes y código de barras
        await new Promise(r => requestAnimationFrame(r));

        // 3. Configurar dimensiones de jsPDF
        const referenceWidth = 330;
        const referenceHeight = 580;

        // Seleccionar directamente la cara del ticket (.ticket-card-face) omitiendo el wrapper de perspectiva 3D
        const frontFace = document.querySelector('#pdf-card-front .ticket-card-face');
        const backFace = document.querySelector('#pdf-card-back .ticket-card-face');

        const createFlatFaceContainer = (faceNode) => {{
          const container = document.createElement('div');
          container.style.width = referenceWidth + 'px';
          container.style.height = referenceHeight + 'px';
          container.style.position = 'relative';
          container.style.overflow = 'hidden';
          container.style.borderRadius = '24px';
          container.style.background = 'linear-gradient(135deg, rgba(16, 19, 35, 0.95) 0%, rgba(8, 10, 18, 0.99) 100%)';
          container.style.border = '1px solid rgba(159, 85, 255, 0.3)';
          container.style.boxShadow = '0 20px 50px rgba(0, 0, 0, 0.4)';
          
          const faceClone = faceNode.cloneNode(true);
          faceClone.style.position = 'absolute';
          faceClone.style.inset = '0';
          faceClone.style.width = '100%';
          faceClone.style.height = '100%';
          faceClone.style.transform = 'none';
          faceClone.style.display = 'flex';
          
          container.appendChild(faceClone);
          return container;
        }};

        const frontContainer = createFlatFaceContainer(frontFace);
        const backContainer = createFlatFaceContainer(backFace);

        const {{ jsPDF }} = window.jspdf;
        const pdf = new jsPDF({{
          orientation: 'portrait',
          unit: 'mm',
          format: 'a4'
        }});

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();

        const renderFaceToPdf = async (flatContainer, isBackPage = false) => {{
          // Posicionar en el viewport visible con baja opacidad para forzar la carga de fuentes
          const captureZone = document.createElement('div');
          captureZone.style.cssText = 'position: fixed; top: 0; left: 0; width: 330px; height: 580px; opacity: 0.01; z-index: -100; pointer-events: none;';
          captureZone.appendChild(flatContainer);
          document.body.appendChild(captureZone);
          
          // Inline de imágenes locales/remotas a Base64 para evitar bloqueos CORS
          const images = captureZone.querySelectorAll('img');
          for (const img of images) {{
            if (img.src && !img.src.startsWith('data:')) {{
              await Promise.race([
                new Promise((resolve) => {{
                  const tempImg = new Image();
                  tempImg.crossOrigin = "anonymous";
                  tempImg.onload = () => {{
                    try {{
                      const canvas = document.createElement('canvas');
                      canvas.width = tempImg.naturalWidth || tempImg.width;
                      canvas.height = tempImg.naturalHeight || tempImg.height;
                      const ctx = canvas.getContext('2d');
                      ctx.drawImage(tempImg, 0, 0);
                      img.src = canvas.toDataURL('image/png');
                    }} catch (e) {{
                      console.warn("Base64 inline failed:", e);
                    }}
                    resolve();
                  }};
                  tempImg.onerror = () => resolve();
                  tempImg.src = img.src;
                }}),
                new Promise(r => setTimeout(r, 200))
              ]);
            }}
          }}
          
          // Asegurar que las fuentes premium (Outfit) se hayan cargado por completo
          await document.fonts.ready;
          await new Promise(r => setTimeout(r, 100)); // Tiempo de renderizado
          await new Promise(r => requestAnimationFrame(r));

          // Establecer opacidad en 1 temporalmente para que html2canvas no capture la cara del ticket transparente
          captureZone.style.opacity = '1';

          const canvas = await html2canvas(captureZone, {{
            scale: 3.0, // Escala HD superior para textos y QR híper-nítidos
            useCORS: true,
            allowTaint: true,
            backgroundColor: null,
            logging: false
          }});

          // Restaurar opacidad a 0.01 por seguridad
          captureZone.style.opacity = '0.01';

          const ratio = referenceWidth / referenceHeight;
          const imgWidth = 114;
          const imgHeight = imgWidth / ratio;
          const x = (pdfWidth - imgWidth) / 2;
          const y = (pdfHeight - imgHeight) / 2;

          if (isBackPage) {{
            pdf.addPage();
          }}

          const imgData = canvas.toDataURL('image/png');
          pdf.addImage(imgData, 'PNG', x, y, imgWidth, imgHeight, undefined, 'FAST');
          captureZone.remove();
        }};

        // Render Frente
        await renderFaceToPdf(frontContainer, false);
        // Render Reverso
        await renderFaceToPdf(backContainer, true);

        // Descarga automática segura con el nombre dinámico correcto
        pdf.save("Ticket-Reservent-{ticket_code}.pdf");

        // Actualizar interfaz a estado exitoso
        document.getElementById('status-title').textContent = "¡Ticket Descargado!";
        document.getElementById('status-desc').innerHTML = "Tu PDF VIP oficial se ha descargado con éxito.<br>Ya puedes cerrar esta pestaña.";
        document.getElementById('loader').style.display = 'none';
        document.getElementById('success-icon').style.display = 'block';
        document.getElementById('close-btn').style.display = 'inline-block';
      }} catch (err) {{
        console.error("Error al generar ticket:", err);
        document.getElementById('status-title').textContent = "Error al Generar PDF";
        document.getElementById('status-desc').textContent = "Hubo un problema al generar tu ticket. Inténtalo de nuevo.";
        document.getElementById('loader').style.display = 'none';
      }}
    }};
  </script>
</body>
</html>"""
    
    return HTMLResponse(content=html_content)
