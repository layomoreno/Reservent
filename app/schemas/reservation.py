from datetime import datetime, timezone
from typing import Optional, List
from pydantic import BaseModel, ConfigDict, Field, field_validator, field_serializer
from app.schemas.event import EventResponse
from app.schemas.user import UserResponse


class ReservationCreate(BaseModel):
    """
    Schema para solicitar una reserva (RF_09).
    """
    event_id: int
    quantity: int = Field(..., gt=0, description="La cantidad de entradas debe ser mayor a cero")


class ReservationResponse(BaseModel):
    """
    Schema de respuesta para reservas.
    """
    id: int
    user_id: int
    event_id: int
    quantity: int
    status: str
    created_at: datetime
    updated_at: Optional[datetime]
    event: Optional[EventResponse] = None

    model_config = ConfigDict(from_attributes=True)


class PaymentCreate(BaseModel):
    """
    Schema de entrada para procesar el pago (RF_10).
    Para eventos de pago: enviar wompi_card_token + wompi_acceptance_token.
    Para eventos gratuitos: enviar holder_name solamente.
    """
    holder_name: str
    # ── Wompi integration fields ─────────────────────────────────────────
    wompi_card_token: Optional[str] = None          # tok_test_XXXX obtenido en el frontend
    wompi_acceptance_token: Optional[str] = None    # acceptance_token del merchant
    # ── Fallback (compatibilidad) ────────────────────────────────────────
    card_number: Optional[str] = None               # Solo para trazabilidad, no se almacena

    @field_validator("holder_name")
    @classmethod
    def holder_name_not_empty(cls, v):
        if not v or not v.strip():
            raise ValueError("El nombre del titular de la tarjeta es obligatorio")
        return v.strip()


class PaymentResponse(BaseModel):
    """
    Schema de respuesta para el pago (simulado o via Wompi real) registrado.
    """
    id: int
    reservation_id: int
    holder_name: str
    masked_card_number: str
    amount: float
    result: str
    wompi_transaction_id: Optional[str] = None
    wompi_status: Optional[str] = None
    processed_at: datetime

    model_config = ConfigDict(from_attributes=True)


class TicketResponse(BaseModel):
    """
    Schema de respuesta para tickets digitales (RF_16).
    """
    id: int
    reservation_id: int
    ticket_code: str
    qr_code_url: Optional[str]
    status: str
    generated_at: datetime
    used_at: Optional[datetime]
    user_id: int
    event: Optional[EventResponse] = None
    user: Optional[UserResponse] = None

    model_config = ConfigDict(from_attributes=True)

    @field_serializer('generated_at')
    def serialize_generated_at(self, dt: datetime) -> str:
        if dt.tzinfo is not None:
            dt = dt.astimezone(timezone.utc)
        else:
            dt = dt.replace(tzinfo=timezone.utc)
        ms = dt.microsecond // 1000
        return dt.strftime('%Y-%m-%dT%H:%M:%S') + f".{ms:03d}Z"

    @field_serializer('used_at')
    def serialize_used_at(self, dt: Optional[datetime]) -> Optional[str]:
        if dt is None:
            return None
        if dt.tzinfo is not None:
            dt = dt.astimezone(timezone.utc)
        else:
            dt = dt.replace(tzinfo=timezone.utc)
        ms = dt.microsecond // 1000
        return dt.strftime('%Y-%m-%dT%H:%M:%S') + f".{ms:03d}Z"


class CheckoutConfirmResponse(BaseModel):
    """
    Schema de respuesta final de confirmación de pago.
    """
    payment: PaymentResponse
    reservation: ReservationResponse
    ticket: Optional[TicketResponse] = None
    message: str


class TicketValidationResponse(BaseModel):
    """
    Schema de respuesta para la validación de un ticket digital (RF_17).
    """
    valid: bool
    status: str
    message: str
    ticket: Optional[TicketResponse] = None
