from sqlalchemy.orm import Session

from app.models.user import User


def get_user_by_email(database: Session, email: str):
    """
    Busca un usuario por correo electrónico.
    Se utiliza para validar correo único (RF_01) y para autenticación (RF_02).
    """
    return database.query(User).filter(User.email == email).first()


def get_user_by_id(database: Session, user_id: int):
    """
    Busca un usuario por su ID.
    Se utiliza para obtener el usuario actual a partir del token JWT.
    """
    return database.query(User).filter(User.id == user_id).first()


def create_user(database: Session, email: str, password_hash: str, name: str):
    """
    Crea un nuevo usuario en la base de datos (CU_01, paso 14).
    La contraseña ya debe estar hasheada antes de llegar aquí (RNF_01).
    Rol por defecto: 'user' (según reservent-db.sql).
    """
    new_user = User(
        email=email,
        password_hash=password_hash,
        name=name,
        role="user"
    )

    database.add(new_user)
    database.commit()
    database.refresh(new_user)

    return new_user


def update_user(database: Session, user: User, name: str, email: str):
    """
    Actualiza la información básica del usuario (nombre y correo) (RF_04).
    Asigna el timestamp de actualización correspondiente en UTC.
    """
    from datetime import datetime, timezone

    user.name = name.strip()
    user.email = email.strip()
    user.updated_at = datetime.now(timezone.utc)

    database.commit()
    database.refresh(user)

    return user


def update_user_password(database: Session, user: "User", new_password_hash: str):
    """
    Actualiza solo el hash de contraseña del usuario en la base de datos.
    Asigna el timestamp de actualización correspondiente en UTC.
    """
    from datetime import datetime, timezone

    user.password_hash = new_password_hash
    user.updated_at = datetime.now(timezone.utc)

    database.commit()
    database.refresh(user)

    return user
