import base64
import json
import os
import shutil
import tempfile
from datetime import datetime
from pathlib import Path
import pytest

from app.services.mail_service import send_ticket_email, _outbox_dir


# Mock classes representing SQL Alchemy models used by Reservent
class MockEvent:
    def __init__(self, id, name, location, start_datetime):
        self.id = id
        self.name = name
        self.location = location
        self.start_datetime = start_datetime


class MockReservation:
    def __init__(self, id, quantity):
        self.id = id
        self.quantity = quantity


class MockTicket:
    def __init__(self, id, user_id, ticket_code, status, generated_at, qr_code_url=None):
        self.id = id
        self.user_id = user_id
        self.ticket_code = ticket_code
        self.status = status
        self.generated_at = generated_at
        self.qr_code_url = qr_code_url


class MockPayment:
    def __init__(self, id, amount):
        self.id = id
        self.amount = amount


@pytest.fixture
def temp_outbox():
    # Guardar las variables de entorno originales para poder restaurarlas
    original_env = {
        "MAIL_OUTBOX_DIR": os.getenv("MAIL_OUTBOX_DIR"),
        "EMAIL_USER": os.getenv("EMAIL_USER"),
        "EMAIL_PASS": os.getenv("EMAIL_PASS"),
        "SMTP_HOST": os.getenv("SMTP_HOST"),
        "BREVO_API_KEY": os.getenv("BREVO_API_KEY"),
    }
    
    # Crear un outbox temporal limpio
    temp_dir = tempfile.mkdtemp(prefix="test_mail_outbox_")
    os.environ["MAIL_OUTBOX_DIR"] = temp_dir
    
    # Limpiar variables que forzarían el envío real (SMTP/Brevo) durante el test
    for var in ["EMAIL_USER", "EMAIL_PASS", "SMTP_HOST", "BREVO_API_KEY"]:
        os.environ.pop(var, None)
        
    yield Path(temp_dir)
    
    # Limpiar directorio temporal
    shutil.rmtree(temp_dir)
    
    # Restaurar variables originales
    for var, val in original_env.items():
        if val is not None:
            os.environ[var] = val
        else:
            os.environ.pop(var, None)


def test_send_ticket_email_success_and_inline_rendering(temp_outbox):
    # ── 1. DEFINICIÓN DE OBJETOS DE PRUEBA ──
    event = MockEvent(
        id=42,
        name="Ultra VIP Concert Experiencia 2026",
        location="Movistar Arena, Bogotá",
        start_datetime=datetime(2026, 7, 15, 20, 30)
    )
    reservation = MockReservation(
        id=789,
        quantity=3
    )
    
    # QR Code pre-generado por la base de datos de la plataforma en Base64
    mock_qr_data = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
    
    ticket = MockTicket(
        id=123,
        user_id=99,
        ticket_code="RSV-ABCDE12345",
        status="active",
        generated_at=datetime(2026, 5, 23, 1, 0),
        qr_code_url=mock_qr_data
    )
    payment = MockPayment(
        id=456,
        amount=350000.0
    )

    # ── 2. DETONAR EL ENVÍO ──
    result = send_ticket_email(
        to_email="vip_buyer@example.com",
        user_name="Layo Moreno",
        event=event,
        reservation=reservation,
        ticket=ticket,
        payment=payment
    )

    # Verificar que se reportó guardado local (outbox)
    assert result.sent is False
    assert result.mode == "outbox"
    assert result.outbox_path is not None

    # ── 3. VALIDAR LA PERSISTENCIA EN EL OUTBOX ──
    outbox_files = list(temp_outbox.glob("*.json"))
    assert len(outbox_files) == 1
    
    with open(outbox_files[0], "r", encoding="utf-8") as f:
        mail_data = json.load(f)

    # Comprobaciones de metadatos básicos
    assert mail_data["to"] == "vip_buyer@example.com"
    assert "Ultra VIP Concert Experiencia 2026" in mail_data["subject"]
    
    # Comprobar cuerpo de texto plano fallback
    assert "Ultra VIP Concert Experiencia 2026" in mail_data["text"]
    assert "RSV-ABCDE12345" in mail_data["text"]

    # Comprobaciones del HTML premium y compatibilidad
    html_content = mail_data["html"]
    assert html_content is not None
    assert "Layo Moreno" in html_content
    assert "Ultra VIP Concert Experiencia 2026" in html_content
    assert "Movistar Arena, Bogotá" in html_content
    assert "15/07/2026 20:30" in html_content
    assert "3 entrada(s)" in html_content
    assert "RSV-ABCDE12345" in html_content
    assert "$350.000 COP" in html_content  # Verificación del formato de moneda colombiana COP
    assert "ACTIVO" in html_content  # Verificación del estado del ticket
    assert "✦ VIP ACCESS" in html_content  # Verificación de badge VIP

    # ── 4. COMPROBAR ESTRUCTURA DE IMÁGENES INLINE (CID) ──
    assert "inline_attachments" in mail_data
    attachments = mail_data["inline_attachments"]
    assert len(attachments) == 2

    # Verificar QR Code embebido
    qr_att = next((a for a in attachments if a["content_id"] == "qrcode"), None)
    assert qr_att is not None
    assert qr_att["filename"] == "qrcode.png"
    assert qr_att["maintype"] == "image"
    assert qr_att["subtype"] == "png"
    # Decodificar y validar que coincide con la imagen de 1x1 del mock_qr_data original
    decoded_qr_bytes = base64.b64decode(qr_att["data_b64"])
    assert len(decoded_qr_bytes) > 0
    assert b"PNG" in decoded_qr_bytes
    
    # Confirmar referencia CID en el HTML
    assert 'src="cid:qrcode"' in html_content

    # Verificar Código de Barras Code 128 autogenerado
    barcode_att = next((a for a in attachments if a["content_id"] == "barcode"), None)
    assert barcode_att is not None
    assert barcode_att["filename"] == "barcode.png"
    assert barcode_att["maintype"] == "image"
    assert barcode_att["subtype"] == "png"
    
    decoded_barcode_bytes = base64.b64decode(barcode_att["data_b64"])
    assert len(decoded_barcode_bytes) > 0
    assert b"PNG" in decoded_barcode_bytes
    
    # Confirmar referencia CID en el HTML
    assert 'src="cid:barcode"' in html_content


def test_send_ticket_email_fallback_qr_generation(temp_outbox):
    # Si por algún motivo de base de datos el qr_code_url está vacío,
    # el sistema de correo debe ser capaz de re-generarlo de forma robusta
    event = MockEvent(
        id=10,
        name="Concierto Íntimo",
        location="Teatro Colón",
        start_datetime=datetime(2026, 6, 1, 19, 0)
    )
    reservation = MockReservation(
        id=55,
        quantity=1
    )
    ticket = MockTicket(
        id=999,
        user_id=88,
        ticket_code="TCK-FALLBACK-123",
        status="used",
        generated_at=datetime(2026, 5, 23, 2, 0),
        qr_code_url=None  # QR nulo para detonar la generación en caliente
    )
    payment = MockPayment(
        id=11,
        amount=15.5  # < 500, interpretado como USD
    )

    send_ticket_email(
        to_email="fallback_test@example.com",
        user_name="Layo Moreno",
        event=event,
        reservation=reservation,
        ticket=ticket,
        payment=payment
    )

    outbox_files = list(temp_outbox.glob("*.json"))
    assert len(outbox_files) == 1
    
    with open(outbox_files[0], "r", encoding="utf-8") as f:
        mail_data = json.load(f)

    # Verificar que el estado USADO se renderiza adecuadamente
    assert "USADO" in mail_data["html"]
    assert "$15.50 USD" in mail_data["html"]  # Formato USD

    # Verificar que se generó un QR funcional e independiente y se anexó correctamente
    attachments = mail_data["inline_attachments"]
    assert len(attachments) == 2
    
    qr_att = next((a for a in attachments if a["content_id"] == "qrcode"), None)
    assert qr_att is not None
    decoded_qr_bytes = base64.b64decode(qr_att["data_b64"])
    assert len(decoded_qr_bytes) > 0
    assert b"PNG" in decoded_qr_bytes


def test_send_ticket_email_with_base64_banner_cid_mapping(temp_outbox):
    # ── 1. DEFINICIÓN DE OBJETOS DE PRUEBA ──
    # Guardamos el banner base64 en la descripción del evento usando el formato "descripción|||banner_base64|||precio"
    mock_banner_base64 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
    event_description_serialized = f"Concierto exclusivo de prueba|||{mock_banner_base64}|||150000"
    
    event = MockEvent(
        id=77,
        name="Concierto de Prueba con Banner Base64",
        location="Teatro Movistar",
        start_datetime=datetime(2026, 9, 20, 21, 0)
    )
    # Sobreescribimos la propiedad description
    event.description = event_description_serialized
    
    reservation = MockReservation(id=101, quantity=2)
    ticket = MockTicket(
        id=555,
        user_id=12,
        ticket_code="TCK-BANNER-BASE64",
        status="active",
        generated_at=datetime(2026, 5, 25, 12, 0),
        qr_code_url=None
    )
    payment = MockPayment(id=888, amount=300000.0)

    # ── 2. DELEGAR AL SERVICIO DE CORREO ──
    result = send_ticket_email(
        to_email="test_banner@example.com",
        user_name="Layo Moreno",
        event=event,
        reservation=reservation,
        ticket=ticket,
        payment=payment
    )

    assert result.sent is False
    assert result.mode == "outbox"

    # ── 3. VALIDAR LA PERSISTENCIA EN EL OUTBOX ──
    outbox_files = list(temp_outbox.glob("*.json"))
    assert len(outbox_files) == 1
    
    with open(outbox_files[0], "r", encoding="utf-8") as f:
        mail_data = json.load(f)

    html_content = mail_data["html"]
    
    # Comprobar que el HTML del correo hace referencia al CID en lugar de incrustar el string base64
    assert 'src="cid:event_banner"' in html_content
    assert mock_banner_base64 not in html_content

    # Comprobar que el banner está presente en inline_attachments
    attachments = mail_data["inline_attachments"]
    banner_att = next((a for a in attachments if a["content_id"] == "event_banner"), None)
    assert banner_att is not None
    assert banner_att["filename"] == "banner.png"
    assert banner_att["maintype"] == "image"
    assert banner_att["subtype"] == "png"
    
    # Decodificar y validar bytes
    decoded_banner_bytes = base64.b64decode(banner_att["data_b64"])
    assert len(decoded_banner_bytes) > 0
    assert b"PNG" in decoded_banner_bytes

