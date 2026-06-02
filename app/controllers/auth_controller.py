from fastapi import APIRouter, Depends, status, Request
from sqlalchemy.orm import Session

from app.database import get_database
from app.schemas.user import (
    UserRegister,
    UserLogin,
    UserResponse,
    TokenResponse,
    MessageResponse,
    UserUpdate,
    UserPasswordChange,
    PasswordResetRequest,
    PasswordResetConfirm,
)
from app.services.auth_service import register_user, login_user, update_user_profile, change_user_password
from app.utils.security import get_current_user
from app.models.user import User


router = APIRouter(
    prefix="/api/auth",
    tags=["Autenticación - Módulo 1"]
)


@router.post(
    "/register",
    response_model=MessageResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Registrar nuevo usuario (RF_01)",
    description="Permite que un usuario visitante cree una nueva cuenta en Reservent. "
                "Valida correo único, formato de email, fuerza de contraseña y "
                "coincidencia de contraseñas según CU_01."
)
def register(user_data: UserRegister, database: Session = Depends(get_database)):
    """
    Endpoint de registro de usuario (RF_01 / CU_01).

    Validaciones realizadas:
    - Campos vacíos (Pydantic)
    - Formato de correo electrónico (EmailStr)
    - Fuerza de contraseña: mínimo 8 caracteres, mayúsculas, minúsculas, números
    - Coincidencia de contraseñas
    - Correo electrónico no duplicado (servicio)

    Retorna mensaje de confirmación y redirige al login (CU_01, paso 16-17).
    """
    new_user = register_user(
        database=database,
        email=user_data.email,
        password=user_data.password,
        name=user_data.name
    )

    return MessageResponse(
        message="Registro exitoso. Ya puede iniciar sesión.",
        detail=f"Usuario registrado con correo: {new_user.email}"
    )


@router.post(
    "/login",
    response_model=TokenResponse,
    summary="Iniciar sesión (RF_02)",
    description="Permite que un usuario registrado inicie sesión con correo y contraseña. "
                "Retorna un token JWT para acceso autenticado según CU_02."
)
def login(user_data: UserLogin, database: Session = Depends(get_database)):
    """
    Endpoint de inicio de sesión (RF_02 / CU_02).

    Validaciones realizadas:
    - Campos vacíos (Pydantic)
    - Formato de correo electrónico (EmailStr)
    - Credenciales contra la base de datos (servicio)
    - Mensaje genérico si las credenciales son incorrectas

    Retorna token JWT y datos del usuario autenticado.
    """
    access_token, user = login_user(
        database=database,
        email=user_data.email,
        password=user_data.password
    )

    return TokenResponse(
        access_token=access_token,
        token_type="bearer",
        user=UserResponse.model_validate(user)
    )


@router.get(
    "/me",
    response_model=UserResponse,
    summary="Obtener usuario actual",
    description="Retorna la información del usuario autenticado. "
                "Requiere un token JWT válido en el header Authorization."
)
def get_me(current_user: User = Depends(get_current_user)):
    """
    Endpoint protegido que retorna los datos del usuario autenticado.
    Verifica que el token JWT sea válido y que el usuario exista.
    """
    return UserResponse.model_validate(current_user)


@router.put(
    "/me",
    response_model=UserResponse,
    summary="Actualizar información básica del perfil (RF_04)",
    description="Permite al usuario autenticado actualizar su nombre y correo. "
                "Si el correo se cambia, se valida que no esté en uso por otro usuario."
)
@router.patch(
    "/me",
    response_model=UserResponse,
    summary="Actualizar información básica del perfil via PATCH (RF_04)",
    description="Permite al usuario autenticado actualizar su nombre y correo via PATCH."
)
@router.post(
    "/me",
    response_model=UserResponse,
    summary="Actualizar información básica del perfil via POST (RF_04)",
    description="Permite al usuario autenticado actualizar su nombre y correo via POST."
)
def update_profile(
    profile_data: UserUpdate,
    current_user: User = Depends(get_current_user),
    database: Session = Depends(get_database)
):
    """
    Endpoint para actualizar el perfil del usuario (RF_04 / CU_04).
    Retorna el usuario con la información actualizada.
    """
    updated_user = update_user_profile(
        database=database,
        user=current_user,
        name=profile_data.name,
        email=profile_data.email
    )
    return UserResponse.model_validate(updated_user)


@router.put(
    "/password",
    response_model=MessageResponse,
    summary="Cambiar contraseña del usuario autenticado",
    description="Permite al usuario autenticado cambiar su contraseña de forma segura. "
                "Requiere la contraseña actual, la nueva y su confirmación."
)
@router.post(
    "/password",
    response_model=MessageResponse,
    summary="Cambiar contraseña via POST (alias de robustez)",
    description="Alias POST del endpoint de cambio de contraseña para compatibilidad."
)
def change_password(
    password_data: UserPasswordChange,
    current_user: User = Depends(get_current_user),
    database: Session = Depends(get_database)
):
    """
    Endpoint protegido de cambio de contraseña (RF_04 - Nota: contraseña separada del perfil).

    Validaciones realizadas:
    - Contraseña actual correcta (servicio)
    - Nueva contraseña diferente a la actual (servicio)
    - Fuerza de la nueva contraseña: mínimo 8 caracteres, mayúsculas, minúsculas, números (schema)
    - Coincidencia de nueva contraseña y confirmación (schema)
    """
    change_user_password(
        database=database,
        user=current_user,
        current_password=password_data.current_password,
        new_password=password_data.new_password
    )

    return MessageResponse(
        message="Contraseña actualizada correctamente.",
        detail=f"La contraseña del usuario {current_user.email} fue actualizada exitosamente."
    )


@router.post(
    "/recover-password/request",
    response_model=MessageResponse,
    summary="Solicitar código de recuperación de contraseña (RF_03)",
    description="Permite solicitar un código temporal de 6 dígitos para recuperar contraseña. "
                "No revela la existencia del usuario por motivos de seguridad."
)
def request_recovery(
    request_data: PasswordResetRequest,
    request: Request,
    database: Session = Depends(get_database)
):
    from app.services.password_reset_service import request_password_reset
    
    client_ip = request.client.host if request.client else "No registrada"
    user_agent_header = request.headers.get("user-agent", "Automático")
    
    os_name = "Dispositivo"
    ua_lower = user_agent_header.lower()
    if "macintosh" in ua_lower or "mac os x" in ua_lower:
        os_name = "macOS"
    elif "windows" in ua_lower:
        os_name = "Windows"
    elif "android" in ua_lower:
        os_name = "Android"
    elif "iphone" in ua_lower or "ipad" in ua_lower:
        os_name = "iOS"
    elif "linux" in ua_lower:
        os_name = "Linux"

    browser_name = "Navegador"
    if "brave" in ua_lower:
        browser_name = "Brave Browser"
    elif "edg" in ua_lower:
        browser_name = "Microsoft Edge"
    elif "chrome" in ua_lower:
        browser_name = "Google Chrome"
    elif "firefox" in ua_lower:
        browser_name = "Mozilla Firefox"
    elif "safari" in ua_lower:
        browser_name = "Apple Safari"

    device_info = f"{os_name} - {browser_name}" if os_name != "Dispositivo" or browser_name != "Navegador" else "Dispositivo Automático"

    result = request_password_reset(database, request_data.email, client_ip=client_ip, user_agent=device_info)
    return MessageResponse(
        message=result["message"],
        detail=result["detail"]
    )


@router.post(
    "/recover-password/reset",
    response_model=MessageResponse,
    summary="Restablecer contraseña usando código temporal (RF_03)",
    description="Permite restablecer la contraseña ingresando el código de 6 dígitos "
                "y la nueva contraseña con validaciones de complejidad."
)
def reset_password(
    confirm_data: PasswordResetConfirm,
    database: Session = Depends(get_database)
):
    from app.services.password_reset_service import reset_password_with_code
    result = reset_password_with_code(
        database=database,
        reset_code=confirm_data.reset_code,
        new_password=confirm_data.new_password
    )
    return MessageResponse(
        message=result["message"]
    )


@router.delete(
    "/me",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Eliminar la cuenta del usuario autenticado",
    description="Permite que el usuario autenticado elimine permanentemente su cuenta. "
                "Devuelve los cupos de sus reservas al inventario de eventos y limpia/elimina todos sus registros."
)
def delete_my_account(
    current_user: User = Depends(get_current_user),
    database: Session = Depends(get_database)
):
    """
    Endpoint para eliminar de forma segura la cuenta del usuario autenticado (DELETE /api/auth/me).
    """
    from app.services.auth_service import delete_user_account
    delete_user_account(database=database, user=current_user)
    return


