from sqlalchemy.orm import Session
from app.models.notification import Notification
import json

class NotificationRepository:
    def create_notification(self, db: Session, user_id: int, notification_type: str, title: str, message: str, data: dict = None, status: str = "pending") -> Notification:
        data_str = json.dumps(data) if data else None
        db_notification = Notification(
            user_id=user_id,
            type=notification_type,
            title=title,
            message=message,
            data=data_str,
            status=status
        )
        db.add(db_notification)
        db.commit()
        db.refresh(db_notification)
        return db_notification

    def get_user_notifications(self, db: Session, user_id: int, limit: int = 50, offset: int = 0):
        return db.query(Notification).filter(
            Notification.user_id == user_id,
            Notification.status.in_(["delivered", "sent", "read", "pending"])
        ).order_by(Notification.created_at.desc()).offset(offset).limit(limit).all()

    def get_unread_count(self, db: Session, user_id: int) -> int:
        return db.query(Notification).filter(
            Notification.user_id == user_id,
            Notification.status.in_(["delivered", "sent", "pending"])
        ).count()

    def mark_as_read(self, db: Session, notification_id: int, user_id: int) -> bool:
        from app.services.notifications.states import NotificationStateMachine
        notification = db.query(Notification).filter(
            Notification.id == notification_id,
            Notification.user_id == user_id
        ).first()
        if notification:
            if NotificationStateMachine.can_transition(notification.status, "read"):
                notification.status = "read"
                db.commit()
                return True
        return False


    def mark_all_as_read(self, db: Session, user_id: int):
        db.query(Notification).filter(
            Notification.user_id == user_id,
            Notification.status.in_(["delivered", "sent", "pending"])
        ).update({"status": "read"}, synchronize_session=False)
        db.commit()

    def clear_all_notifications(self, db: Session, user_id: int):
        db.query(Notification).filter(Notification.user_id == user_id).delete(synchronize_session=False)
        db.commit()

notification_repository = NotificationRepository()

