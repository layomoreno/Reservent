from fastapi import APIRouter, Depends, WebSocket, WebSocketDisconnect, HTTPException, Header
from sqlalchemy.orm import Session
from app.database import get_db
from app.core.websocket_manager import websocket_manager
from app.repositories.notification_repository import notification_repository
from jose import jwt
from typing import Optional

from app.utils.security import SECRET_KEY, ALGORITHM


router = APIRouter(prefix="/api/notifications", tags=["Notifications"])

async def get_user_id_from_token(token: str) -> Optional[int]:
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return int(payload.get("sub"))
    except Exception:
        return None


def get_user_id_from_auth(token: Optional[str] = None, authorization: Optional[str] = Header(None)) -> int:
    actual_token = None
    if token:
        actual_token = token
    elif authorization and authorization.startswith("Bearer "):
        actual_token = authorization.split(" ")[1]
        
    if not actual_token:
        raise HTTPException(status_code=401, detail="Authentication token required")
        
    try:
        payload = jwt.decode(actual_token, SECRET_KEY, algorithms=[ALGORITHM])
        return int(payload.get("sub"))
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid or expired token")


@router.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket, token: Optional[str] = None):
    import random
    if token and token != "guest":
        user_id = await get_user_id_from_token(token)
        if not user_id:
            await websocket.close(code=1008)
            return
    else:
        # Asignar un user_id negativo aleatorio para invitados (solo escucharán broadcasts)
        user_id = -random.randint(10000, 99999)

    await websocket_manager.connect(websocket, user_id)
    try:
        while True:
            # Mantener conexión viva y esperar posibles mensajes del cliente (ej. ping/pong)
            data = await websocket.receive_text()
    except WebSocketDisconnect:
        websocket_manager.disconnect(websocket, user_id)


@router.get("/")
def get_my_notifications(
    token: Optional[str] = None,
    authorization: Optional[str] = Header(None),
    limit: int = 50,
    offset: int = 0,
    db: Session = Depends(get_db)
):
    """API para cargar el historial de notificaciones al abrir el panel."""
    user_id = get_user_id_from_auth(token, authorization)
    notifications = notification_repository.get_user_notifications(db, user_id, limit, offset)
    unread_count = notification_repository.get_unread_count(db, user_id)
    
    return {
        "status": "success",
        "data": {
            "notifications": [
                {
                    "id": n.id,
                    "type": n.type,
                    "title": n.title,
                    "message": n.message,
                    "data": n.data,
                    "status": n.status,
                    "created_at": n.created_at.isoformat()
                } for n in notifications
            ],
            "unread_count": unread_count
        }
    }


@router.put("/{notification_id}/read")
def mark_as_read(
    notification_id: int,
    token: Optional[str] = None,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db)
):
    user_id = get_user_id_from_auth(token, authorization)
    success = notification_repository.mark_as_read(db, notification_id, user_id)
    if success:
        return {"status": "success", "message": "Notification marked as read"}
    raise HTTPException(status_code=404, detail="Notification not found")


@router.put("/read-all")
@router.post("/mark_all_read")
def mark_all_as_read(
    token: Optional[str] = None,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db)
):
    user_id = get_user_id_from_auth(token, authorization)
    notification_repository.mark_all_as_read(db, user_id)
    return {"status": "success", "message": "All notifications marked as read"}


@router.delete("/")
@router.delete("")
def clear_all_notifications(
    token: Optional[str] = None,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db)
):
    user_id = get_user_id_from_auth(token, authorization)
    notification_repository.clear_all_notifications(db, user_id)
    return {"status": "success", "message": "All notifications cleared"}

