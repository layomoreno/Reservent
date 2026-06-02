import re
from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, EmailStr, field_validator


# ============================================================
# Schemas de entrada (Request)
# ============================================================

class UserRegister(BaseModel):
    """
    Schema de registro de usuario (RF_01).
    Valida correo, fuerza de contraseña y coincidencia de contraseñas
    según el flujo del caso de uso CU_01.
    """
    email: EmailStr
    password: str
    confirm_password: str
    name: str

    @field_validator("name")
    @classmethod
    def name_not_empty(cls, v):
        if not v or not v.strip():
            raise ValueError("El nombre completo es obligatorio")
        return v.strip()

    @field_validator("password")
    @classmethod
    def password_strength(cls, v):
        """
        Valida requisitos de seguridad de la contraseña (CU_01, paso 10):
        - Mínimo 8 caracteres
        - Al menos una mayúscula
        - Al menos una minúscula
        - Al menos un número
        """
        if len(v) < 8:
            raise ValueError(
                "La contraseña debe tener al menos 8 caracteres"
            )
        if not re.search(r"[A-Z]", v):
            raise ValueError(
                "La contraseña debe incluir al menos una letra mayúscula"
            )
        if not re.search(r"[a-z]", v):
            raise ValueError(
                "La contraseña debe incluir al menos una letra minúscula"
            )
        if not re.search(r"[0-9]", v):
            raise ValueError(
                "La contraseña debe incluir al menos un número"
            )
        return v

    @field_validator("confirm_password")
    @classmethod
    def passwords_match(cls, v, info):
        """
        Verifica que las contraseñas coincidan (CU_01, paso 12).
        """
        password = info.data.get("password")
        if password and v != password:
            raise ValueError("Las contraseñas no coinciden")
        return v


class UserLogin(BaseModel):
    """
    Schema de inicio de sesión (RF_02).
    Valida que los campos no estén vacíos y que el correo tenga formato válido.
    """
    email: EmailStr
    password: str

    @field_validator("password")
    @classmethod
    def password_not_empty(cls, v):
        if not v or not v.strip():
            raise ValueError("La contraseña es obligatoria")
        return v

class UserPasswordChange(BaseModel):
    """
    Schema de cambio de contraseña del usuario autenticado.
    Valida fuerza de la contraseña nueva y coincidencia con la confirmación.
    La verificación de la contraseña actual se realiza en la capa de servicio (bcrypt compare).
    """
    current_password: str
    new_password: str
    confirm_password: str

    @field_validator("current_password")
    @classmethod
    def current_password_not_empty(cls, v):
        if not v or not v.strip():
            raise ValueError("La contraseña actual es obligatoria")
        return v

    @field_validator("new_password")
    @classmethod
    def new_password_strength(cls, v):
        """
        Valida requisitos de seguridad de la nueva contraseña:
        - Mínimo 8 caracteres
        - Al menos una mayúscula
        - Al menos una minúscula
        - Al menos un número
        """
        if len(v) < 8:
            raise ValueError(
                "La nueva contraseña debe tener al menos 8 caracteres"
            )
        if not re.search(r"[A-Z]", v):
            raise ValueError(
                "La nueva contraseña debe incluir al menos una letra mayúscula"
            )
        if not re.search(r"[a-z]", v):
            raise ValueError(
                "La nueva contraseña debe incluir al menos una letra minúscula"
            )
        if not re.search(r"[0-9]", v):
            raise ValueError(
                "La nueva contraseña debe incluir al menos un número"
            )
        return v

    @field_validator("confirm_password")
    @classmethod
    def passwords_match(cls, v, info):
        """
        Verifica que la nueva contraseña y la confirmación coincidan.
        """
        new_password = info.data.get("new_password")
        if new_password and v != new_password:
            raise ValueError("Las contraseñas no coinciden")
        return v


class UserUpdate(BaseModel):
    """
    Schema de actualización de datos básicos de usuario (RF_04).
    Valida que los campos no estén vacíos y cumplan con los criterios de longitud y formato.
    """
    name: str
    email: EmailStr

    @field_validator("name")
    @classmethod
    def name_validation(cls, v):
        if not v or not v.strip():
            raise ValueError("El nombre completo es obligatorio")
        v = v.strip()
        if len(v) < 2 or len(v) > 100:
            raise ValueError("El nombre debe tener entre 2 y 100 caracteres")
        return v


# ============================================================
# Schemas de salida (Response)
# ============================================================

class UserResponse(BaseModel):
    """
    Schema de respuesta del usuario (sin datos sensibles).
    Campos alineados con la tabla 'users' de reservent-db.sql.
    """
    id: int
    email: str
    name: str
    role: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class TokenResponse(BaseModel):
    """
    Schema de respuesta del token JWT (RF_02).
    """
    access_token: str
    token_type: str = "bearer"
    user: UserResponse


class MessageResponse(BaseModel):
    """
    Schema genérico para mensajes del sistema.
    """
    message: str
    detail: Optional[str] = None


class PasswordResetRequest(BaseModel):
    """
    Schema para solicitar código de recuperación de contraseña (RF_03).
    """
    email: EmailStr


class PasswordResetConfirm(BaseModel):
    """
    Schema para reestablecer contraseña usando código temporal (RF_03).
    Valida complejidad estricta: min 8 caracteres, mayúscula, minúscula, número y carácter especial.
    """
    reset_code: str
    new_password: str
    confirm_password: str

    @field_validator("reset_code")
    @classmethod
    def reset_code_not_empty(cls, v):
        if not v or not v.strip():
            raise ValueError("El código de recuperación es obligatorio")
        return v.strip()

    @field_validator("new_password")
    @classmethod
    def new_password_strength(cls, v):
        if len(v) < 8:
            raise ValueError("La nueva contraseña debe tener al menos 8 caracteres")
        if not re.search(r"[A-Z]", v):
            raise ValueError("La nueva contraseña debe incluir al menos una letra mayúscula")
        if not re.search(r"[a-z]", v):
            raise ValueError("La nueva contraseña debe incluir al menos una letra minúscula")
        if not re.search(r"[0-9]", v):
            raise ValueError("La nueva contraseña debe incluir al menos un número")
        if not re.search(r"[^a-zA-Z0-9\s]", v):
            raise ValueError("La nueva contraseña debe incluir al menos un carácter especial (ej. !, @, #, $, %)")
        return v

    @field_validator("confirm_password")
    @classmethod
    def passwords_match(cls, v, info):
        new_password = info.data.get("new_password")
        if new_password and v != new_password:
            raise ValueError("Las contraseñas no coinciden")
        return v

