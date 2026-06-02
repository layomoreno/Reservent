from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Numeric, DateTime, ForeignKey
from sqlalchemy.orm import relationship

from app.database import Base


class SimulatedPayment(Base):
    """
    Entidad SimulatedPayment - Módulo de Confirmación de Pagos (RF_10).
    Almacena los detalles del pago (simulado o real via Wompi) para auditoría y facturación.
    Cuando wompi_transaction_id está presente, el pago fue procesado por la pasarela Wompi real.
    """
    __tablename__ = "simulated_payments"

    id = Column(Integer, primary_key=True, autoincrement=True)
    reservation_id = Column(Integer, ForeignKey("reservations.id"), unique=True, nullable=False)
    holder_name = Column(String(100), nullable=False)
    masked_card_number = Column(String(25), nullable=False)
    amount = Column(Numeric(10, 2), nullable=False)
    result = Column(String(30), nullable=False, index=True)  # 'approved', 'rejected'
    # ── Wompi real transaction tracking ─────────────────────────────────
    wompi_transaction_id = Column(String(100), nullable=True, index=True)   # ID de transacción Wompi (ej. 12345)
    wompi_status = Column(String(30), nullable=True)            # APPROVED / DECLINED / ERROR / PENDING
    # ────────────────────────────────────────────────────────────────────
    processed_at = Column(DateTime, nullable=False, default=lambda: datetime.now(timezone.utc))
    created_at = Column(DateTime, nullable=False, default=lambda: datetime.now(timezone.utc))

    reservation = relationship("Reservation")

    def __repr__(self):
        return (
            f"<SimulatedPayment(id={self.id}, reservation_id={self.reservation_id}, "
            f"result='{self.result}', wompi_id='{self.wompi_transaction_id}')>"
        )
