import sys
from pathlib import Path

# Asegurar que el paquete app sea accesible desde la raíz
project_root = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(project_root))

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.database import Base, get_database
from app.models import User, Event, Reservation, Ticket, PasswordReset
from app.main import app

# ============================================================
# Configuración de base de datos de prueba (SQLite en memoria)
# ============================================================
SQLALCHEMY_DATABASE_URL = "sqlite://"

test_engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)

TestingSessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=test_engine
)

# Registrar y crear las tablas
Base.metadata.create_all(bind=test_engine)

def override_get_database():
    database = TestingSessionLocal()
    try:
        yield database
    finally:
        database.close()

app.dependency_overrides[get_database] = override_get_database
client = TestClient(app)

# Helper function to obtain authenticated Authorization headers
def get_auth_headers(email: str = "test@example.com", password: str = "Reservent2024", name: str = "Test User", role: str = "user"):
    db = TestingSessionLocal()
    existing = db.query(User).filter(User.email == email).first()
    if not existing:
        from app.utils.security import hash_password
        new_user = User(
            email=email,
            password_hash=hash_password(password),
            name=name,
            role=role
        )
        db.add(new_user)
        db.commit()
        db.refresh(new_user)
    db.close()

    # Iniciar sesión para obtener el token JWT
    login_data = {"email": email, "password": password}
    response = client.post("/api/auth/login", json=login_data)
    token = response.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}

# Fixture autoejecutable para limpiar la base de datos entre cada test
@pytest.fixture(autouse=True)
def clean_db():
    db = TestingSessionLocal()
    for table in reversed(Base.metadata.sorted_tables):
        db.execute(table.delete())
    db.commit()
    db.close()
    yield

# ============================================================
# Tests para DELETE /api/auth/me (Eliminación de Cuenta / Soft-Delete)
# ============================================================

def test_delete_user_hard_delete():
    """Verifica que un usuario sin eventos creados sea eliminado físicamente de la BD."""
    headers = get_auth_headers(email="normal@reservent.com", role="user")
    
    db = TestingSessionLocal()
    user = db.query(User).filter(User.email == "normal@reservent.com").first()
    assert user is not None
    db.close()
    
    # Ejecutar eliminación
    response = client.delete("/api/auth/me", headers=headers)
    assert response.status_code == 204
    
    # Comprobar eliminación física
    db = TestingSessionLocal()
    user_after = db.query(User).filter(User.email == "normal@reservent.com").first()
    assert user_after is None
    db.close()

def test_delete_user_soft_delete_due_to_created_events():
    """Verifica que un creador con eventos asociados sea anonimizado lógicamente para preservar la integridad referencial."""
    headers = get_auth_headers(email="creator@reservent.com", role="admin")
    
    db = TestingSessionLocal()
    creator = db.query(User).filter(User.email == "creator@reservent.com").first()
    user_id = creator.id
    
    # Crear un evento creado por este usuario administrador
    from datetime import datetime, timedelta
    event = Event(
        name="Clase de Cocina Italiana",
        description="Aprende a hacer pasta|||Banner|||50000.00",
        start_datetime=datetime.now() + timedelta(days=1),
        location="Calle 45",
        modality="presencial",
        event_type="event",
        total_capacity=10,
        available_capacity=10,
        status="available",
        created_by=user_id
    )
    db.add(event)
    db.commit()
    db.close()
    
    # Ejecutar eliminación
    response = client.delete("/api/auth/me", headers=headers)
    assert response.status_code == 204
    
    # Comprobar que el correo original ya no existe
    db = TestingSessionLocal()
    user_by_email = db.query(User).filter(User.email == "creator@reservent.com").first()
    assert user_by_email is None
    
    # Comprobar que el registro de usuario fue anonimizado (correo modificado, contraseña y nombre limpiados, rol cambiado)
    soft_deleted_user = db.query(User).filter(User.id == user_id).first()
    assert soft_deleted_user is not None
    assert soft_deleted_user.email.startswith(f"deleted_{user_id}_")
    assert soft_deleted_user.email.endswith("@reservent.internal")
    assert soft_deleted_user.name == "Usuario Eliminado"
    assert soft_deleted_user.role == "deleted"
    db.close()

def test_delete_user_restores_capacity():
    """Verifica que al eliminar un usuario, sus reservas confirmadas liberen sus cupos de vuelta al evento."""
    creator_headers = get_auth_headers(email="creator@reservent.com", role="admin")
    
    db = TestingSessionLocal()
    creator = db.query(User).filter(User.email == "creator@reservent.com").first()
    
    # Crear un evento de prueba
    from datetime import datetime, timedelta
    event = Event(
        name="Gran Concierto",
        description="Espectacular concierto|||Banner|||25000.00",
        start_datetime=datetime.now() + timedelta(days=1),
        location="Movistar Arena",
        modality="presencial",
        event_type="event",
        total_capacity=10,
        available_capacity=7,  # Quedan 7 porque ya reservamos 3 en teoría
        status="available",
        created_by=creator.id
    )
    db.add(event)
    db.commit()
    db.refresh(event)
    event_id = event.id
    db.close()
    
    # Registrar un usuario normal que reservará 3 entradas
    user_headers = get_auth_headers(email="normal@reservent.com", role="user")
    db = TestingSessionLocal()
    normal_user = db.query(User).filter(User.email == "normal@reservent.com").first()
    
    reservation = Reservation(
        user_id=normal_user.id,
        event_id=event_id,
        quantity=3,
        status="confirmed"
    )
    db.add(reservation)
    db.commit()
    db.refresh(reservation)
    
    ticket = Ticket(
        reservation_id=reservation.id,
        user_id=normal_user.id,
        ticket_code="TCK-1234",
        status="active"
    )
    db.add(ticket)
    db.commit()
    db.close()
    
    # Eliminar cuenta del usuario normal
    response = client.delete("/api/auth/me", headers=user_headers)
    assert response.status_code == 204
    
    # Comprobar que los cupos reservados fueron restaurados al evento original
    db = TestingSessionLocal()
    event_after = db.query(Event).filter(Event.id == event_id).first()
    assert event_after.available_capacity == 10  # 7 + 3 cupos devueltos
    db.close()

# ============================================================
# Tests para DELETE /api/events/{event_id} (Cancelación de Eventos - RF_08)
# ============================================================

def test_cancel_event_successful():
    """Verifica que un administrador pueda cancelar un evento libre de reservas confirmadas."""
    headers = get_auth_headers(email="admin@reservent.com", role="admin")
    
    db = TestingSessionLocal()
    admin = db.query(User).filter(User.email == "admin@reservent.com").first()
    
    from datetime import datetime, timedelta
    event = Event(
        name="Taller de Pintura",
        description="Aprende acuarela|||Banner|||0.0",
        start_datetime=datetime.now() + timedelta(days=2),
        location="Galería Central",
        modality="presencial",
        event_type="event",
        total_capacity=15,
        available_capacity=15,
        status="available",
        created_by=admin.id
    )
    db.add(event)
    db.commit()
    db.refresh(event)
    event_id = event.id
    db.close()
    
    # Cancelar el evento
    response = client.delete(f"/api/events/{event_id}", headers=headers)
    assert response.status_code == 200
    assert response.json()["message"] == "Evento cancelado correctamente"
    
    # Comprobar estado final en la BD
    db = TestingSessionLocal()
    event_after = db.query(Event).filter(Event.id == event_id).first()
    assert event_after.status == "cancelled"
    db.close()

def test_cancel_event_forbidden_with_reservations():
    """Verifica que la cancelación sea rechazada con HTTP 400 si el evento tiene reservas confirmadas."""
    admin_headers = get_auth_headers(email="admin@reservent.com", role="admin")
    
    db = TestingSessionLocal()
    admin = db.query(User).filter(User.email == "admin@reservent.com").first()
    
    from datetime import datetime, timedelta
    event = Event(
        name="Curso de Yoga",
        description="Yoga al amanecer|||Banner|||15000.00",
        start_datetime=datetime.now() + timedelta(days=2),
        location="Parque El Virrey",
        modality="presencial",
        event_type="event",
        total_capacity=10,
        available_capacity=8,
        status="available",
        created_by=admin.id
    )
    db.add(event)
    db.commit()
    db.refresh(event)
    event_id = event.id
    db.close()
    
    # Crear una reserva confirmada asociada al evento
    customer_headers = get_auth_headers(email="customer@reservent.com", role="user")
    db = TestingSessionLocal()
    customer = db.query(User).filter(User.email == "customer@reservent.com").first()
    
    reservation = Reservation(
        user_id=customer.id,
        event_id=event_id,
        quantity=2,
        status="confirmed"
    )
    db.add(reservation)
    db.commit()
    db.close()
    
    # Intentar cancelar el evento como administrador -> debe denegarse
    response = client.delete(f"/api/events/{event_id}", headers=admin_headers)
    assert response.status_code == 400
    assert "No es posible cancelar un evento con reservas confirmadas" in response.json()["detail"]
    
    # Comprobar que el evento sigue "available" en la BD
    db = TestingSessionLocal()
    event_after = db.query(Event).filter(Event.id == event_id).first()
    assert event_after.status == "available"
    db.close()
