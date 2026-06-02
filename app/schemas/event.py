from datetime import datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field, field_validator


class EventCreate(BaseModel):
    """
    Schema para la creación de un evento o servicio (RF_05).
    """
    name: str
    description: Optional[str] = None
    event_type: str = "event"  # 'event', 'service'
    modality: str = "presencial"  # 'presencial', 'virtual', 'hibrido'
    location: Optional[str] = None
    start_datetime: datetime
    end_datetime: Optional[datetime] = None
    total_capacity: int = Field(..., gt=0)

    @field_validator("name")
    @classmethod
    def name_not_empty(cls, v):
        if not v or not v.strip():
            raise ValueError("El nombre del evento es obligatorio")
        return v.strip()

    @field_validator("event_type")
    @classmethod
    def event_type_valid(cls, v):
        if v not in ["event", "service"]:
            raise ValueError("El tipo de evento debe ser 'event' o 'service'")
        return v

    @field_validator("modality")
    @classmethod
    def modality_valid(cls, v):
        if v not in ["presencial", "virtual", "hibrido"]:
            raise ValueError("La modalidad debe ser 'presencial', 'virtual' o 'hibrido'")
        return v


class EventUpdate(BaseModel):
    """
    Schema para la actualización de un evento (RF_06).
    """
    name: str
    description: Optional[str] = None
    event_type: str
    modality: str
    location: Optional[str] = None
    start_datetime: datetime
    end_datetime: Optional[datetime] = None
    total_capacity: int = Field(..., gt=0)
    status: str

    @field_validator("name")
    @classmethod
    def name_not_empty(cls, v):
        if not v or not v.strip():
            raise ValueError("El nombre del evento es obligatorio")
        return v.strip()

    @field_validator("event_type")
    @classmethod
    def event_type_valid(cls, v):
        if v not in ["event", "service"]:
            raise ValueError("El tipo de evento debe ser 'event' o 'service'")
        return v

    @field_validator("modality")
    @classmethod
    def modality_valid(cls, v):
        if v not in ["presencial", "virtual", "hibrido"]:
            raise ValueError("La modalidad debe ser 'presencial', 'virtual' o 'hibrido'")
        return v

    @field_validator("status")
    @classmethod
    def status_valid(cls, v):
        if v not in ["available", "sold_out", "finished", "cancelled"]:
            raise ValueError("El estado del evento no es válido")
        return v


class EventResponse(BaseModel):
    """
    Schema de respuesta pública/privada de eventos.
    """
    id: int
    created_by: int
    name: str
    description: Optional[str]
    event_type: str
    modality: str
    location: Optional[str]
    start_datetime: datetime
    end_datetime: Optional[datetime]
    total_capacity: int
    available_capacity: int
    status: str
    created_at: datetime
    updated_at: Optional[datetime]
    updated_by: Optional[int]

    model_config = ConfigDict(from_attributes=True)


class EventAdminStatsResponse(BaseModel):
    total_capacity: int
    available_capacity: int
    tickets_sold: int
    occupancy_percentage: float
    start_datetime: datetime
    status: str
    pending_reservations_count: int
    confirmed_reservations_count: int
    revenue: float
    validations_count: int

    model_config = ConfigDict(from_attributes=True)


class EventBuyerResponse(BaseModel):
    buyer_name: str
    buyer_email: str
    purchase_date: datetime
    quantity: int
    ticket_status: str
    ticket_code: str

    model_config = ConfigDict(from_attributes=True)

