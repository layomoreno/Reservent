"""
Módulo de integración con Wompi (Colombia) - Pasarela de pagos.
Documentación oficial: https://docs.wompi.co/

Flujo:
  1. GET /v1/merchants/{public_key} → obtener acceptance_token
  2. POST /v1/tokens/cards → tokenizar tarjeta (se hace en frontend con public key)
  3. POST /v1/transactions → crear transacción con card_token (se hace en backend con private key)
"""

import os
import httpx
from typing import Optional

# ─────────────────────────────────────────────────────────
# Configuración Wompi Sandbox
# ─────────────────────────────────────────────────────────
WOMPI_SANDBOX_URL = os.getenv("WOMPI_SANDBOX_URL", "https://sandbox.wompi.co/v1")
WOMPI_PROD_URL = "https://production.wompi.co/v1"

# Llaves de prueba sandbox públicas de Wompi (reemplazar con llaves reales de tu cuenta)
# Para obtener llaves propias: https://comercios.wompi.co → Developers → Sandbox
WOMPI_PUBLIC_KEY = os.getenv("WOMPI_PUBLIC_KEY", "pub_test_t3ZFbxAUxMgpBMomxNSAQTM20sMos3RO")
WOMPI_PRIVATE_KEY = os.getenv("WOMPI_PRIVATE_KEY", "prv_test_X3Ef5nroFJVMFkHh7cDvFLvT60pM0s1V")

# Usa sandbox siempre que la llave sea de prueba
def get_base_url() -> str:
    key = WOMPI_PRIVATE_KEY or ""
    return WOMPI_SANDBOX_URL if "test" in key else WOMPI_PROD_URL


def get_acceptance_token() -> str:
    """
    Obtiene el acceptance_token requerido por Wompi para crear transacciones.
    Este token se usa en el body de cada transacción y expira periódicamente.
    """
    url = f"{get_base_url()}/merchants/{WOMPI_PUBLIC_KEY}"
    try:
        with httpx.Client(timeout=15.0) as client:
            response = client.get(url)
            response.raise_for_status()
            data = response.json()
            return data["data"]["presigned_acceptance"]["acceptance_token"]
    except httpx.HTTPStatusError as exc:
        raise ValueError(
            f"[Wompi] Error al obtener acceptance token: {exc.response.status_code} — {exc.response.text}"
        )
    except Exception as exc:
        raise ValueError(f"[Wompi] Error de conexión: {exc}")


def create_card_transaction(
    *,
    card_token: str,
    acceptance_token: str,
    amount_in_cents: int,
    currency: str = "COP",
    customer_email: str,
    holder_name: str,
    reference: str,
    installments: int = 1,
) -> dict:
    """
    Crea una transacción de pago con tarjeta de crédito/débito en Wompi.

    Args:
        card_token: Token de tarjeta obtenido desde el frontend (tok_test_...)
        acceptance_token: Token de aceptación de términos obtenido con get_acceptance_token()
        amount_in_cents: Monto en centavos de la moneda (ej. para $25.000 COP → 2500000)
        currency: 'COP' (Colombia)
        customer_email: Correo del comprador
        holder_name: Nombre del titular de la tarjeta
        reference: Referencia única del pago (ej. "RSV-2026-RES42")
        installments: Número de cuotas (default: 1)

    Returns:
        dict con 'id', 'status', 'reference', 'amount_in_cents', etc.
    """
    url = f"{get_base_url()}/transactions"
    headers = {
        "Authorization": f"Bearer {WOMPI_PRIVATE_KEY}",
        "Content-Type": "application/json",
    }
    body = {
        "amount_in_cents": amount_in_cents,
        "currency": currency,
        "customer_email": customer_email,
        "reference": reference,
        "acceptance_token": acceptance_token,
        "payment_method": {
            "type": "CARD",
            "installments": installments,
            "token": card_token,
        },
    }

    try:
        with httpx.Client(timeout=30.0) as client:
            response = client.post(url, headers=headers, json=body)
            response.raise_for_status()
            return response.json()["data"]
    except httpx.HTTPStatusError as exc:
        error_body = {}
        try:
            error_body = exc.response.json()
        except Exception:
            pass
        raise ValueError(
            f"[Wompi] Error al procesar transacción: {exc.response.status_code} — "
            f"{error_body.get('error', {}).get('messages', exc.response.text)}"
        )
    except Exception as exc:
        raise ValueError(f"[Wompi] Error de conexión al procesar pago: {exc}")


def get_transaction_status(transaction_id: str) -> str:
    """
    Consulta el estado final de una transacción Wompi.
    Estados posibles: PENDING, APPROVED, DECLINED, VOIDED, ERROR
    """
    url = f"{get_base_url()}/transactions/{transaction_id}"
    headers = {"Authorization": f"Bearer {WOMPI_PRIVATE_KEY}"}
    try:
        with httpx.Client(timeout=15.0) as client:
            response = client.get(url, headers=headers)
            response.raise_for_status()
            return response.json()["data"]["status"]
    except Exception as exc:
        raise ValueError(f"[Wompi] Error al consultar transacción: {exc}")
