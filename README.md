# Reservent API

**Sistema de reservas de eventos con tickets digitales**
Universidad Nacional de Colombia - Ingeniería de Software 1

## Descripción

Reservent es una plataforma que permite la gestión de eventos, reserva de entradas, simulación de pagos y generación/validación de tickets digitales únicos.

## Stack Tecnológico

- **Backend:** Python + FastAPI
- **ORM:** SQLAlchemy
- **Base de datos:** PostgreSQL 16 (Docker)
- **Autenticación:** JWT (python-jose) + bcrypt (passlib)
- **Validación:** Pydantic v2
- **Tests:** pytest + httpx

## Requisitos Previos

- Python 3.12 o superior
- Docker Desktop
- Docker Compose

## Instalación Rápida

### Linux / Mac / Git Bash

```bash
chmod +x setup.sh
./setup.sh
```

### Windows

```cmd
setup.bat
```

## Instalación Manual

```bash
# 1. Crear y activar entorno virtual
python3 -m venv venv
source venv/bin/activate  # Linux/Mac
# venv\Scripts\activate   # Windows

# 2. Instalar dependencias
pip install -r requirements.txt

# 3. Levantar base de datos
docker compose up -d

# 4. Ejecutar servidor
uvicorn app.main:app --reload
```

## Endpoints Implementados

### Módulo 1 - Gestión de Usuarios

| Método | Endpoint | Descripción | Requisito |
|--------|----------|-------------|-----------|
| POST | `/api/auth/register` | Registro de usuario | RF_01 |
| POST | `/api/auth/login` | Inicio de sesión | RF_02 |
| GET | `/api/auth/me` | Usuario actual (protegido) | — |

## Documentación de la API

Con el servidor ejecutándose, acceder a:
- **Swagger UI:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc

## Configuración de correos

Reservent envía códigos de recuperación y tickets electrónicos por SMTP cuando estas variables están configuradas:

```bash
SMTP_HOST=smtp.tu-proveedor.com
SMTP_PORT=587
SMTP_USER=usuario
SMTP_PASSWORD=clave
SMTP_TLS=true
SMTP_SSL=false
MAIL_FROM="Reservent <no-reply@reservent.com>"
MAIL_EXPOSE_SANDBOX_CODE=false
```

En desarrollo, si `SMTP_HOST` no existe, los correos se guardan en `.mail_outbox` para poder revisar el contenido sin credenciales reales.

## Recuperación de contraseña con Node.js + Express + MongoDB

También se incluye una implementación completa del flujo "Olvidé mi contraseña" con React/Tailwind en frontend y Node.js + Express + MongoDB en backend.

### Archivos creados

Backend:

```text
backend/
├── server.js
├── package.json
├── .env.example
├── controllers/authController.js
├── middleware/errorHandler.js
├── middleware/rateLimiter.js
├── middleware/validateRequest.js
├── models/User.js
├── models/PasswordResetToken.js
├── routes/authRoutes.js
├── services/emailService.js
├── services/passwordResetService.js
└── utils/
    ├── otp.js
    └── passwordRules.js
```

Frontend React:

```text
frontend/
├── react-index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── App.jsx
├── main.jsx
├── .env.example
├── components/
│   ├── AuthCard.jsx
│   ├── FormInput.jsx
│   └── PasswordRequirement.jsx
├── pages/
│   ├── ForgotPassword.jsx
│   └── ResetPassword.jsx
├── services/authService.js
└── styles/tailwind.css
```

### Variables `.env`

Configura estas variables en la raíz del proyecto o en `backend/.env`:

```bash
MONGO_URI=mongodb://127.0.0.1:27017/reservent
JWT_SECRET=change_this_secret_in_production
SMTP_HOST=smtp-relay.brevo.com
SMTP_PORT=587
SMTP_USER=tu_usuario_smtp_brevo
SMTP_PASS=tu_clave_smtp_brevo
SMTP_PASSWORD=tu_clave_smtp_brevo
BREVO_API_KEY=tu_api_key_brevo_opcional_si_smtp_esta_bloqueado
MAIL_EXPOSE_SANDBOX_CODE=false
MAIL_FROM="Reservent <no-reply@reservent.com>"
PORT=5050
CLIENT_URL=http://localhost:5173,http://localhost:5174,http://localhost:8000
```

Para el frontend React:

```bash
VITE_API_URL=http://localhost:5050/api
```

### Ejecutar

```bash
docker compose up -d mongo

cd backend
npm install
npm run dev
```

```bash
cd frontend
npm install
npm run dev
```

Abre la UI React en:

```text
http://localhost:5173/react-index.html
```

Endpoints:

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/auth/forgot-password` | Solicita código OTP sin revelar si el correo existe |
| POST | `/api/auth/resend-password-code` | Reenvía un nuevo código OTP |
| POST | `/api/auth/reset-password` | Valida OTP, expiración, intentos y actualiza contraseña con bcrypt |

El OTP vence en 10 minutos, tiene límite de intentos y se elimina después de usarse.

## Ejecutar Tests

```bash
export PYTHONPATH="${PWD}"
python -m pytest tests/ -v
```

## Estructura del Proyecto

```
Reservent/
├── app/
│   ├── __init__.py
│   ├── main.py              # Aplicación FastAPI
│   ├── database.py           # Configuración SQLAlchemy
│   ├── models/
│   │   ├── __init__.py
│   │   └── user.py           # Entidad Usuario
│   ├── schemas/
│   │   ├── __init__.py
│   │   └── user.py           # Schemas Pydantic
│   ├── controllers/
│   │   ├── __init__.py
│   │   └── auth_controller.py # Endpoints de autenticación
│   ├── services/
│   │   ├── __init__.py
│   │   └── auth_service.py    # Lógica de registro y login
│   ├── repositories/
│   │   ├── __init__.py
│   │   └── user_repository.py # Acceso a datos de usuarios
│   └── utils/
│       ├── __init__.py
│       └── security.py        # Hashing y JWT
├── tests/
│   └── test_auth.py           # Tests RF_01 y RF_02
├── documentacion/             # Documentación del proyecto
├── docker-compose.yml
├── requirements.txt
├── setup.sh
├── setup.bat
├── .env
└── README.md
```

## Equipo - TeamMojarra

- **Layo Andrés Moreno Cortés** — Gestión de usuarios y autenticación
- **Jesús David Trochez Morales** — Gestión de eventos
- **Juan Pablo Rodríguez Cruz** — Recuperación y persistencia
- **Francisco Arturo Miranda Cure** — Reservas, pagos y tickets
