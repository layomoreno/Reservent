import base64
import io
import json
import os
import smtplib
import urllib.error
import urllib.request
import uuid
from dataclasses import dataclass
from datetime import datetime, timezone
from email.message import EmailMessage
from email.utils import parseaddr
from html import escape
from pathlib import Path
from typing import Optional


@dataclass
class MailDeliveryResult:
    """
    Resultado de entrega usado por servicios de negocio.
    En desarrollo, si no hay SMTP configurado, el correo queda en outbox local.
    """
    sent: bool
    mode: str
    to_email: str
    subject: str
    outbox_path: Optional[str] = None
    error: Optional[str] = None


def _env_bool(name: str, default: bool = False) -> bool:
    value = os.getenv(name)
    if value is None:
        return default
    return value.strip().lower() in {"1", "true", "yes", "y", "on"}


def _mail_from() -> str:
    email_user = os.getenv("EMAIL_USER")
    return os.getenv("MAIL_FROM") or os.getenv("SMTP_FROM") or (f"Reservent <{email_user}>" if email_user else "Reservent <no-reply@reservent.local>")


def _mail_sender_parts() -> tuple[str, str]:
    name, email = parseaddr(_mail_from())
    return name or "Reservent", email or _mail_from()


def _outbox_dir() -> Path:
    base_dir = Path(os.getenv("MAIL_OUTBOX_DIR", ".mail_outbox"))
    if not base_dir.is_absolute():
        base_dir = Path(__file__).resolve().parents[2] / base_dir
    return base_dir


def _write_outbox(
    to_email: str,
    subject: str,
    text_body: str,
    html_body: Optional[str],
    inline_attachments: Optional[list[dict]] = None,
    error: Optional[str] = None,
) -> str:
    outbox = _outbox_dir()
    outbox.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now(timezone.utc).strftime("%Y%m%d_%H%M%S")
    file_path = outbox / f"{stamp}_{uuid.uuid4().hex[:8]}.json"
    payload = {
        "created_at": datetime.now(timezone.utc).isoformat(),
        "to": to_email,
        "from": _mail_from(),
        "subject": subject,
        "text": text_body,
        "html": html_body,
        "smtp_error": error,
    }
    if inline_attachments:
        payload["inline_attachments"] = [
            {
                "content_id": att["content_id"],
                "filename": att["filename"],
                "maintype": att["maintype"],
                "subtype": att["subtype"],
                "data_b64": base64.b64encode(att["data"]).decode("utf-8")
            }
            for att in inline_attachments
        ]
    file_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    return str(file_path)


def send_email(
    to_email: str,
    subject: str,
    text_body: str,
    html_body: Optional[str] = None,
    inline_attachments: Optional[list[dict]] = None,
) -> MailDeliveryResult:
    """
    Envía un correo real por SMTP cuando SMTP_HOST o EMAIL_USER están configurados.
    Si no hay SMTP o falla la entrega, guarda un outbox local para pruebas.

    Variables soportadas:
    EMAIL_USER, EMAIL_PASS, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD/SMTP_PASS,
    SMTP_TLS, SMTP_SSL, MAIL_FROM.
    """
    email_user = os.getenv("EMAIL_USER")
    email_pass = os.getenv("EMAIL_PASS")

    if email_user and email_pass:
        smtp_host = "smtp.gmail.com"
        smtp_port = 587
        smtp_user = email_user
        smtp_password = email_pass
        use_ssl = False
        use_tls = True
    else:
        brevo_api_key = os.getenv("BREVO_API_KEY")
        if brevo_api_key:
            return _send_email_brevo_api(
                api_key=brevo_api_key,
                to_email=to_email,
                subject=subject,
                text_body=text_body,
                html_body=html_body,
                inline_attachments=inline_attachments,
            )

        smtp_host = os.getenv("SMTP_HOST")
        smtp_port = int(os.getenv("SMTP_PORT", "465" if _env_bool("SMTP_SSL") else "587"))
        smtp_user = os.getenv("SMTP_USER")
        smtp_password = os.getenv("SMTP_PASSWORD") or os.getenv("SMTP_PASS")
        use_ssl = _env_bool("SMTP_SSL", False)
        use_tls = _env_bool("SMTP_TLS", not use_ssl)

    if not smtp_host:
        outbox_path = _write_outbox(to_email, subject, text_body, html_body, inline_attachments)
        print(f"[MAIL OUTBOX] Correo guardado para {to_email}: {outbox_path}")
        return MailDeliveryResult(False, "outbox", to_email, subject, outbox_path=outbox_path)

    message = EmailMessage()
    message["Subject"] = subject
    message["From"] = _mail_from()
    message["To"] = to_email
    message.set_content(text_body)
    if html_body:
        message.add_alternative(html_body, subtype="html")
        if inline_attachments:
            html_part = next(p for p in message.iter_parts() if p.get_content_type() == "text/html")
            for att in inline_attachments:
                html_part.add_related(
                    att["data"],
                    maintype=att["maintype"],
                    subtype=att["subtype"],
                    cid=f"<{att['content_id']}>"
                )

    try:
        if use_ssl:
            with smtplib.SMTP_SSL(smtp_host, smtp_port, timeout=20) as smtp:
                if smtp_user and smtp_password:
                    smtp.login(smtp_user, smtp_password)
                smtp.send_message(message)
        else:
            with smtplib.SMTP(smtp_host, smtp_port, timeout=20) as smtp:
                if use_tls:
                    smtp.starttls()
                if smtp_user and smtp_password:
                    smtp.login(smtp_user, smtp_password)
                smtp.send_message(message)
        print(f"[MAIL SENT] {subject} -> {to_email}")
        return MailDeliveryResult(True, "smtp", to_email, subject)
    except Exception as exc:
        error = str(exc)
        outbox_path = _write_outbox(to_email, subject, text_body, html_body, inline_attachments, error=error)
        print(f"[MAIL ERROR] No se pudo enviar a {to_email}. Outbox: {outbox_path}. Error: {error}")
        return MailDeliveryResult(False, "smtp_failed_outbox", to_email, subject, outbox_path=outbox_path, error=error)


def _send_email_brevo_api(
    api_key: str,
    to_email: str,
    subject: str,
    text_body: str,
    html_body: Optional[str] = None,
    inline_attachments: Optional[list[dict]] = None,
) -> MailDeliveryResult:
    """
    Envía por Brevo Transactional Email API.
    Útil cuando la red bloquea puertos SMTP salientes, porque usa HTTPS/443.
    """
    sender_name, sender_email = _mail_sender_parts()
    payload = {
        "sender": {"name": sender_name, "email": sender_email},
        "to": [{"email": to_email}],
        "subject": subject,
        "textContent": text_body,
    }
    if html_body:
        payload["htmlContent"] = html_body
    if inline_attachments:
        payload["attachment"] = [
            {
                "content": base64.b64encode(att["data"]).decode("utf-8"),
                "name": att["filename"],
            }
            for att in inline_attachments
        ]

    request = urllib.request.Request(
        "https://api.brevo.com/v3/smtp/email",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "accept": "application/json",
            "api-key": api_key,
            "content-type": "application/json",
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            response.read()
        print(f"[MAIL SENT] {subject} -> {to_email} via Brevo API")
        return MailDeliveryResult(True, "brevo_api", to_email, subject)
    except urllib.error.HTTPError as exc:
        error_body = exc.read().decode("utf-8", errors="ignore")
        error = f"HTTP {exc.code}: {error_body}"
    except Exception as exc:
        error = str(exc)

    outbox_path = _write_outbox(to_email, subject, text_body, html_body, inline_attachments, error=error)
    print(f"[MAIL ERROR] Brevo API no pudo enviar a {to_email}. Outbox: {outbox_path}. Error: {error}")
    return MailDeliveryResult(False, "brevo_api_failed_outbox", to_email, subject, outbox_path=outbox_path, error=error)


def _brand_html(title: str, intro: str, body_html: str) -> str:
    return f"""<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{escape(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:#030408;color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">
  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color:#030408;table-layout:fixed;padding:40px 10px;">
    <tr>
      <td align="center">
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width:600px;background:#0A0D16;border:1px solid rgba(255,255,255,0.08);border-radius:28px;box-shadow:0 24px 50px rgba(0,0,0,0.6);overflow:hidden;">
          <tr>
            <td style="padding:32px 40px;border-bottom:1px solid rgba(255,255,255,0.05);background:linear-gradient(180deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0) 100%);">
              <span style="font-size:26px;font-weight:900;letter-spacing:-1px;color:#ffffff;">Reservent<span style="color:#7c3aed;">.</span></span>
              <div style="margin-top:4px;color:#94a3b8;font-size:12px;letter-spacing:1px;text-transform:uppercase;font-weight:600;">Security & Access Systems</div>
            </td>
          </tr>
          <tr>
            <td style="padding:40px;">
              <h1 style="margin:0 0 12px 0;font-size:28px;font-weight:800;line-height:1.2;color:#ffffff;letter-spacing:-0.5px;">{escape(title)}</h1>
              <p style="margin:0 0 32px 0;color:#cbd5e1;font-size:16px;line-height:1.6;">{escape(intro)}</p>
              {body_html}
            </td>
          </tr>
          <tr>
            <td style="padding:24px 40px;background:rgba(255,255,255,0.02);border-top:1px solid rgba(255,255,255,0.05);color:#475569;font-size:12px;line-height:1.6;">
              <div style="margin-bottom:8px;">Este correo fue generado y encriptado automáticamente por <strong>Reservent</strong>.</div>
              Si no reconoces esta actividad, contacta al administrador de seguridad inmediatamente.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>"""


def send_password_reset_code(
    to_email: str, 
    user_name: str, 
    reset_code: str, 
    expires_minutes: int = 15,
    client_ip: str = "No registrada",
    user_agent: str = "Automático"
) -> MailDeliveryResult:
    subject = "🔑 Código de Seguridad - Reservent"
    text = (
        f"Hola {user_name},\n\n"
        f"Tu código de seguridad de Reservent es: {reset_code}\n"
        f"Este código expira en {expires_minutes} minutos.\n\n"
        "Si no solicitaste este cambio, ignora este correo."
    )
    from datetime import datetime
    current_date = datetime.now().strftime("%d %b %Y, %I:%M %p")
    
    # Emoji font fallback string for maximum robustness
    emoji_font = "font-family: 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji', -apple-system, sans-serif;"
    
    # Render digits directly into styled td elements to ensure perfect alignment in mobile email clients
    code_digits_html = ""
    for digit in reset_code:
        code_digits_html += f"""<td align="center" valign="middle" style="width: 34px; height: 46px; border: 1.5px solid rgba(168, 85, 247, 0.45); border-radius: 10px; background: rgba(168, 85, 247, 0.08); font-size: 24px; font-weight: 800; color: #ffffff; font-family: 'Outfit', sans-serif; padding: 0;">
            {escape(digit)}
        </td>
        <td style="width: 4px; padding: 0;">&nbsp;</td>"""

    html = f"""<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Recuperación de contraseña</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
    @media only screen and (max-width: 600px) {{
      .main-card {{
        width: 100% !important;
        border-radius: 20px !important;
      }}
      .card-body {{
        padding: 20px 14px !important;
      }}
      .btn-cta {{
        padding: 14px 20px !important;
        font-size: 15px !important;
      }}
    }}
  </style>
</head>
<body style="margin:0;padding:0;background-color:#07080f;color:#f8fafc;font-family:'Outfit',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">
  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color:#07080f;background-image:radial-gradient(circle at 50% 0%, #1e124c 0%, #07080f 70%);">
    <tr>
      <td align="center" style="padding: 16px 8px;">
        <!-- Header / Logo -->
        <table width="100%" border="0" cellspacing="0" cellpadding="0" align="center" style="max-width:600px;margin-bottom:20px;text-align:center;width:100%;">
            <tr>
                <td align="center">
                    <span style="font-size:30px;font-weight:900;letter-spacing:-1px;color:#ffffff;font-family:'Outfit',sans-serif;">Reservent<span style="color:#a855f7;">.</span></span>
                    <div style="margin-top:4px;color:#94a3b8;font-size:12px;font-weight:500;font-family:'Outfit',sans-serif;">Tickets digitales y reservas premium</div>
                    
                    <!-- Decorative Glowing Shield with Padlock (High-compatibility emoji inside capsule) -->
                    <div style="margin-top:16px;display:inline-block;width:44px;height:44px;background:rgba(168, 85, 247, 0.06);border:1px solid rgba(168, 85, 247, 0.15);border-radius:12px;box-shadow:0 0 15px rgba(168, 85, 247, 0.15);text-align:center;line-height:44px;">
                        <span style="font-size:20px;vertical-align:middle;display:inline-block;line-height:44px;{emoji_font}">🛡️</span>
                    </div>
                </td>
            </tr>
        </table>

        <!-- Main Card -->
        <table class="main-card" width="100%" border="0" cellspacing="0" cellpadding="0" align="center" style="max-width:600px;background:#0d0e1c;border:1px solid rgba(168, 85, 247, 0.22);border-radius:28px;box-shadow:0 30px 60px rgba(0,0,0,0.6), 0 0 40px rgba(168, 85, 247, 0.05);overflow:hidden;width:100%;">
            <tr>
                <td class="card-body" style="padding: 28px 24px;">
                    <table width="100%" border="0" cellspacing="0" cellpadding="0">
                        <tr>
                            <td align="center">
                                <!-- Icono Lock (Circle with Lock Emoji - extremely robust on iOS/Android) -->
                                <table border="0" cellspacing="0" cellpadding="0" align="center" style="margin:0 auto; margin-bottom:20px;">
                                    <tr>
                                        <td align="center" style="width:64px; height:64px; border-radius:50%; background:linear-gradient(135deg, #a855f7 0%, #3b82f6 100%); line-height:64px; text-align:center; box-shadow:0 0 15px rgba(168, 85, 247, 0.3);">
                                            <span style="font-size:28px;vertical-align:middle;display:inline-block;line-height:64px;{emoji_font}">🔒</span>
                                        </td>
                                    </tr>
                                </table>
                                
                                <h1 style="margin:16px 0 10px 0;font-size:28px;font-weight:800;line-height:1.2;color:#ffffff;letter-spacing:-0.5px;text-align:center;font-family:'Outfit',sans-serif;">
                                    Recuperación de <br>
                                    <span style="color:#a855f7;">contraseña</span>
                                </h1>
                                <p style="margin:12px 0 6px 0;color:#ffffff;font-size:15px;line-height:1.6;text-align:center;font-family:'Outfit',sans-serif;">
                                    Hola <span style="color:#c084fc;font-weight:700;">{escape(user_name)}</span>,
                                </p>
                                <p style="margin:0 0 24px 0;color:#94a3b8;font-size:14px;line-height:1.5;text-align:center;max-width:440px;margin-left:auto;margin-right:auto;font-family:'Outfit',sans-serif;">
                                    Hemos recibido una solicitud para recuperar la contraseña de tu cuenta en Reservent.
                                </p>

                                <!-- Code Box -->
                                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background:#131530;border:1px solid rgba(255,255,255,0.05);border-radius:20px;padding:16px;margin-bottom:24px;">
                                    <tr>
                                        <td align="center">
                                            <p style="margin:0 0 14px 0;font-size:12px;color:#94a3b8;font-weight:600;letter-spacing:0.5px;text-align:center;text-transform:uppercase;font-family:'Outfit',sans-serif;">Tu código de recuperación es:</p>
                                            <table border="0" cellspacing="0" cellpadding="0" style="margin:0 auto; width:auto;">
                                                <tr>
                                                    {code_digits_html}
                                                </tr>
                                            </table>
                                            
                                            <div style="margin: 16px 0; border-top: 1px solid rgba(255,255,255,0.06);"></div>
                                            
                                            <div>
                                                <p style="margin:0 0 8px 0;font-size:11px;color:#94a3b8;text-align:center;font-family:'Outfit',sans-serif;">Este código expirará en:</p>
                                                <table border="0" cellspacing="0" cellpadding="0" align="center" style="margin:0 auto; background:rgba(168, 85, 247, 0.08); border:1px solid rgba(168, 85, 247, 0.2); border-radius:100px; padding:5px 16px;">
                                                    <tr>
                                                        <td valign="middle" style="padding-right: 6px; line-height: 1;">
                                                            <span style="font-size:12px;vertical-align:middle;display:inline-block;{emoji_font}">⏱️</span>
                                                        </td>
                                                        <td valign="middle" style="color:#a855f7; font-size:12px; font-weight:700; font-family:'Outfit',sans-serif; line-height:1;">
                                                            {expires_minutes}:00 minutos
                                                        </td>
                                                    </tr>
                                                </table>
                                            </div>
                                        </td>
                                    </tr>
                                </table>

                                <!-- CTA Button -->
                                <a href="https://reservent.co/recuperar" class="btn-cta" style="display:block;width:100%;text-decoration:none;background:linear-gradient(135deg, #a855f7 0%, #3b82f6 100%);color:#ffffff;font-size:15px;font-weight:700;text-align:center;padding:15px 0;border-radius:12px;margin-bottom:12px;box-shadow:0 8px 24px rgba(168, 85, 247, 0.25);font-family:'Outfit',sans-serif;">
                                    Restablecer contraseña
                                </a>
                                <p style="margin:0 0 24px 0;font-size:11px;color:#64748b;text-align:center;font-family:'Outfit',sans-serif;">O ingresa el código manualmente en la página de recuperación.</p>
                            </td>
                        </tr>

                        <!-- Security Advice (Card layout using pure table cells for absolute stability) -->
                        <tr>
                            <td style="padding-top:16px; padding-bottom: 24px;">
                                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background:rgba(168, 85, 247, 0.03); border:1px solid rgba(168, 85, 247, 0.15); border-radius:16px;">
                                    <tr>
                                        <td width="40" valign="top" style="padding:16px 0 16px 16px;">
                                            <div style="width:28px;height:28px;border:1px solid rgba(168, 85, 247, 0.25);border-radius:8px;background:rgba(168, 85, 247, 0.08);text-align:center;line-height:28px;">
                                                <span style="font-size:14px;vertical-align:middle;display:inline-block;line-height:28px;{emoji_font}">🛡️</span>
                                            </div>
                                        </td>
                                        <td valign="middle" style="padding:16px 10px 16px 10px;">
                                            <h4 style="margin:0 0 3px 0;color:#c084fc;font-size:13px;font-weight:700;font-family:'Outfit',sans-serif;">Consejo de seguridad</h4>
                                            <p style="margin:0;color:#94a3b8;font-size:11px;line-height:1.4;font-family:'Outfit',sans-serif;">Si no fuiste tú quien solicitó este código, puedes ignorar este correo de forma segura.</p>
                                        </td>
                                        <td width="20" valign="middle" style="padding:16px 16px 16px 0;" align="right">
                                            <span style="color:#64748b; font-size:18px; font-weight:bold; font-family:'Outfit',sans-serif;">&rsaquo;</span>
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>

                        <!-- Request Info (Clean vertical list layout to prevent overflow) -->
                        <tr>
                            <td style="padding-top:24px; border-top: 1px solid rgba(255,255,255,0.06);">
                                <p style="margin:0 0 12px 0;font-size:12px;color:#a855f7;font-weight:700;letter-spacing:1px;text-transform:uppercase;font-family:'Outfit',sans-serif;">Información de la solicitud</p>
                                <table width="100%" border="0" cellspacing="0" cellpadding="0">
                                    <!-- Date Row -->
                                    <tr>
                                        <td style="padding: 10px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.04);">
                                            <table width="100%" border="0" cellspacing="0" cellpadding="0">
                                                <tr>
                                                    <td width="30" valign="middle">
                                                        <div style="width:24px;height:24px;border:1px solid rgba(168, 85, 247, 0.2);border-radius:6px;background:rgba(168, 85, 247, 0.05);text-align:center;line-height:24px;">
                                                            <span style="font-size:12px;vertical-align:middle;display:inline-block;line-height:24px;{emoji_font}">📅</span>
                                                        </div>
                                                    </td>
                                                    <td valign="middle" style="padding-left:8px;">
                                                        <span style="color:#64748b;font-size:11px;font-weight:700;font-family:'Outfit',sans-serif;text-transform:uppercase;margin-right:6px;">Fecha:</span>
                                                        <span style="color:#cbd5e1;font-size:12px;font-weight:600;font-family:'Outfit',sans-serif;">{current_date}</span>
                                                    </td>
                                                </tr>
                                            </table>
                                        </td>
                                    </tr>
                                    <!-- IP Row -->
                                    <tr>
                                        <td style="padding: 10px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.04);">
                                            <table width="100%" border="0" cellspacing="0" cellpadding="0">
                                                <tr>
                                                    <td width="30" valign="middle">
                                                        <div style="width:24px;height:24px;border:1px solid rgba(168, 85, 247, 0.2);border-radius:6px;background:rgba(168, 85, 247, 0.05);text-align:center;line-height:24px;">
                                                            <span style="font-size:12px;vertical-align:middle;display:inline-block;line-height:24px;{emoji_font}">🌐</span>
                                                        </div>
                                                    </td>
                                                    <td valign="middle" style="padding-left:8px;">
                                                        <span style="color:#64748b;font-size:11px;font-weight:700;font-family:'Outfit',sans-serif;text-transform:uppercase;margin-right:6px;">IP:</span>
                                                        <span style="color:#cbd5e1;font-size:12px;font-weight:600;font-family:'Outfit',sans-serif;">{client_ip}</span>
                                                    </td>
                                                </tr>
                                            </table>
                                        </td>
                                    </tr>
                                    <!-- Device Row -->
                                    <tr>
                                        <td style="padding: 10px 0;">
                                            <table width="100%" border="0" cellspacing="0" cellpadding="0">
                                                <tr>
                                                    <td width="30" valign="middle">
                                                        <div style="width:24px;height:24px;border:1px solid rgba(168, 85, 247, 0.2);border-radius:6px;background:rgba(168, 85, 247, 0.05);text-align:center;line-height:24px;">
                                                            <span style="font-size:12px;vertical-align:middle;display:inline-block;line-height:24px;{emoji_font}">💻</span>
                                                        </div>
                                                    </td>
                                                    <td valign="middle" style="padding-left:8px;">
                                                        <span style="color:#64748b;font-size:11px;font-weight:700;font-family:'Outfit',sans-serif;text-transform:uppercase;margin-right:6px;">Dispositivo:</span>
                                                        <span style="color:#cbd5e1;font-size:12px;font-weight:600;font-family:'Outfit',sans-serif;">{user_agent}</span>
                                                    </td>
                                                </tr>
                                            </table>
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>

        <!-- Footer -->
        <table width="100%" border="0" cellspacing="0" cellpadding="0" align="center" style="max-width:600px;margin-top:28px;text-align:center;width:100%;">
            <tr>
                <td align="center" style="padding:0 16px;">
                    <span style="font-size:18px;font-weight:900;letter-spacing:-0.5px;color:#ffffff;font-family:'Outfit',sans-serif;">Reservent<span style="color:#a855f7;">.</span></span>
                    <p style="margin:10px 0 4px 0;color:#ffffff;font-size:13px;font-weight:700;font-family:'Outfit',sans-serif;">¿Necesitas ayuda?</p>
                    <p style="margin:0 0 16px 0;color:#64748b;font-size:11px;font-family:'Outfit',sans-serif;line-height:1.5;">
                        Contáctanos en <a href="mailto:soporte@reservent.com" style="color:#a855f7;text-decoration:none;font-weight:600;">soporte@reservent.com</a><br>
                        o visita nuestro <a href="#" style="color:#a855f7;text-decoration:none;font-weight:600;">centro de ayuda</a>.
                    </p>
                    
                    <!-- Social Icons Row (Pure high-compatibility native emojis in circles) -->
                    <table border="0" cellspacing="0" cellpadding="0" align="center" style="margin:0 auto; margin-bottom:20px;">
                        <tr>
                            <!-- Instagram -->
                            <td style="padding: 0 8px;">
                                <a href="#" style="display:inline-block; width:36px; height:36px; border-radius:50%; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); text-align:center; line-height:36px; color:#cbd5e1; text-decoration:none;">
                                    <span style="font-size:16px;vertical-align:middle;display:inline-block;line-height:36px;{emoji_font}">📸</span>
                                </a>
                            </td>
                            <!-- Facebook -->
                            <td style="padding: 0 8px;">
                                <a href="#" style="display:inline-block; width:36px; height:36px; border-radius:50%; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); text-align:center; line-height:36px; color:#cbd5e1; text-decoration:none;">
                                    <span style="font-size:16px;vertical-align:middle;display:inline-block;line-height:36px;{emoji_font}">👥</span>
                                </a>
                            </td>
                            <!-- X (Twitter) -->
                            <td style="padding: 0 8px;">
                                <a href="#" style="display:inline-block; width:36px; height:36px; border-radius:50%; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); text-align:center; line-height:36px; color:#cbd5e1; text-decoration:none;">
                                    <span style="font-size:14px;vertical-align:middle;display:inline-block;line-height:36px;{emoji_font}">𝕏</span>
                                </a>
                            </td>
                            <!-- Website Link -->
                            <td style="padding: 0 8px;">
                                <a href="#" style="display:inline-block; width:36px; height:36px; border-radius:50%; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); text-align:center; line-height:36px; color:#cbd5e1; text-decoration:none;">
                                    <span style="font-size:16px;vertical-align:middle;display:inline-block;line-height:36px;{emoji_font}">🌐</span>
                                </a>
                            </td>
                        </tr>
                    </table>
                    
                    <p style="margin:0;color:#cbd5e1;font-size:10px;line-height:1.6;font-family:'Outfit',sans-serif;">
                        &copy; 2026 Reservent. Todos los derechos reservados.<br>
                        Este correo es automático, por favor no respondas.
                    </p>
                </td>
            </tr>
        </table>

      </td>
    </tr>
  </table>
</body>
</html>"""
    return send_email(to_email, subject, text, html)


def send_ticket_email(to_email: str, user_name: str, event, reservation, ticket, payment) -> MailDeliveryResult:
    import base64
    import io
    import barcode
    from barcode.writer import ImageWriter
    import qrcode

    def format_datetime_es(dt):
        if not dt:
            return ""
        months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']
        hour = dt.hour
        ampm = "PM" if hour >= 12 else "AM"
        hour = hour % 12
        if hour == 0:
            hour = 12
        return f"{dt.day} {months[dt.month - 1]} {dt.year} • {hour}:{dt.minute:02d} {ampm}"

    event_name = getattr(event, "name", "Evento Reservent")
    event_location = getattr(event, "location", "Ubicación por confirmar")
    start_datetime = getattr(event, "start_datetime", None)
    date_label = start_datetime.strftime("%d/%m/%Y %H:%M") if start_datetime else "Fecha por confirmar"
    formatted_generated_at = format_datetime_es(getattr(ticket, "generated_at", None))
    formatted_used_at = format_datetime_es(getattr(ticket, "used_at", None)) if getattr(ticket, "used_at", None) else ""
    amount = float(getattr(payment, "amount", 0) or 0)
    ticket_code = getattr(ticket, "ticket_code", "")
    reservation_id = getattr(reservation, "id", "")
    quantity = getattr(reservation, "quantity", 1)
    payment_id = getattr(payment, "id", "")
    ticket_status = getattr(ticket, "status", "active").upper()

    subject = f"Tu Ticket VIP Reservent - {event_name}"
    
    # ── 1. RECUPERAR/GENERAR QR ──
    qr_bytes = None
    qr_url = getattr(ticket, "qr_code_url", None)
    if qr_url and isinstance(qr_url, str) and "base64," in qr_url:
        try:
            _, base64_str = qr_url.split("base64,", 1)
            qr_bytes = base64.b64decode(base64_str.strip())
        except Exception:
            pass

    if not qr_bytes:
        try:
            qr_payload = {
                "ticketId": getattr(ticket, "id", None),
                "eventId": getattr(event, "id", None),
                "userId": getattr(ticket, "user_id", None),
                "validationCode": ticket_code,
                "status": ticket_status.lower(),
                "timestamp": str(getattr(ticket, "generated_at", datetime.now()))
            }
            qr = qrcode.QRCode(version=1, box_size=10, border=2)
            qr.add_data(json.dumps(qr_payload))
            qr.make(fit=True)
            img = qr.make_image(fill_color="black", back_color="white")
            buf = io.BytesIO()
            img.save(buf, format='PNG')
            qr_bytes = buf.getvalue()
        except Exception:
            pass

    # ── 2. GENERAR CÓDIGO DE BARRAS CODE 128 ──
    barcode_bytes = None
    try:
        code128 = barcode.get('code128', ticket_code, writer=ImageWriter())
        buf = io.BytesIO()
        code128.write(buf, options={"background": "white", "foreground": "black", "write_text": False, "module_height": 14.0, "module_width": 0.25})
        barcode_bytes = buf.getvalue()
    except Exception:
        pass

    # ── 3. DISEÑO HTML EXTREMADAMENTE LUXURY & PREMIUM ──
    banner_url = ""
    event_description = getattr(event, "description", "")
    if event_description:
        parts = event_description.split("|||")
        if len(parts) > 1:
            banner_url = parts[1].strip()

    banner_cid = None
    banner_src = ""
    if banner_url:
        if banner_url.startswith("data:image/"):
            try:
                header, base64_str = banner_url.split("base64,", 1)
                subtype = "png"
                if "image/" in header:
                    parts_header = header.split("image/")
                    if len(parts_header) > 1:
                        subtype = parts_header[1].split(";")[0].strip()
                
                banner_bytes = base64.b64decode(base64_str.strip())
                banner_cid = "event_banner"
                banner_src = f"cid:{banner_cid}"
            except Exception as e:
                print(f"[MailService] Error parsing banner base64: {e}")
                banner_src = escape(banner_url)
        else:
            banner_src = escape(banner_url)

    inline_attachments = []
    if qr_bytes:
        inline_attachments.append({"content_id": "qrcode", "filename": "qrcode.png", "maintype": "image", "subtype": "png", "data": qr_bytes})
    if barcode_bytes:
        inline_attachments.append({"content_id": "barcode", "filename": "barcode.png", "maintype": "image", "subtype": "png", "data": barcode_bytes})
    if banner_cid:
        inline_attachments.append({
            "content_id": banner_cid,
            "filename": f"banner.{subtype}",
            "maintype": "image",
            "subtype": subtype,
            "data": banner_bytes
        })

    status_color = "#10b981"
    status_label = "ACTIVO"
    if ticket_status == "USED":
        status_color = "#94a3b8"
        status_label = "USADO"
    elif ticket_status == "CANCELLED":
        status_color = "#ef4444"
        status_label = "CANCELADO"

    currency = "COP" if amount > 500 else "USD"
    amount_str = f"${amount:,.0f} COP".replace(",", ".") if currency == "COP" else f"${amount:,.2f} USD"
    subtitle = "✦ VIP ACCESS" if "vip" in event_name.lower() or amount > 100000 else "✦ OFFICIAL TICKET"

    text = (
        f"Hola {user_name},\n\n"
        f"Aquí tienes tu ticket digital para {event_name}.\n"
        f"Serial: {ticket_code}\n\n"
        "Presenta el código QR en la entrada."
    )

    # Emoji font fallback string for maximum robustness
    emoji_font = "font-family: 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji', -apple-system, sans-serif;"

    html = f"""<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tu Ticket Digital - {escape(event_name)}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
    @media only screen and (max-width: 600px) {{
      .col-stack {{
        width: 100% !important;
        float: none !important;
        margin-left: auto !important;
        margin-right: auto !important;
        margin-bottom: 20px !important;
      }}
    }}
  </style>
</head>
<body style="margin:0;padding:0;background-color:#0b0b12;color:#f8fafc;font-family:'Outfit',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">
  <!-- Main Wrapper -->
  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color:#0b0b12;background-image:radial-gradient(circle at top left, #120b29 0%, #0b0b12 50%), radial-gradient(circle at bottom right, #091026 0%, #0b0b12 50%);">
    <tr>
      <td align="center" style="padding: 20px 8px;">
        <!-- Logo -->
        <table width="100%" border="0" cellspacing="0" cellpadding="0" align="center" style="max-width:620px;margin-bottom:24px;width:100%;">
            <tr>
                <td align="left">
                    <span style="font-size:26px;font-weight:900;letter-spacing:-1px;color:#ffffff;font-family:'Outfit',sans-serif;">Reservent<span style="color:#8b5cf6;">.</span></span><br>
                    <span style="font-size:12px;color:#94a3b8;font-family:'Outfit',sans-serif;">Tickets digitales y reservas premium</span>
                </td>
                <td align="right" valign="middle">
                    <div style="display:inline-block;padding:4px 14px;background:rgba(139,92,246,0.15);border:1px solid rgba(139,92,246,0.3);border-radius:100px;color:#c084fc;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;font-family:'Outfit',sans-serif;">
                        {escape(subtitle)}
                    </div>
                </td>
            </tr>
        </table>

        <!-- Check circle & Title -->
        <table width="100%" border="0" cellspacing="0" cellpadding="0" align="center" style="max-width:620px;margin-bottom:28px;text-align:center;width:100%;">
            <tr>
                <td align="center">
                    <table border="0" cellspacing="0" cellpadding="0" align="center" style="margin: 0 auto; margin-bottom: 16px;">
                        <tr>
                            <td align="center" style="width:52px; height:52px; border-radius:50%; background:linear-gradient(135deg, #10b981 0%, #059669 100%); line-height:52px; text-align:center; box-shadow:0 0 25px rgba(16,185,129,0.35);">
                                <span style="font-size:22px;color:#ffffff;line-height:52px;{emoji_font}">✅</span>
                            </td>
                        </tr>
                    </table>
                    <h1 style="margin:0 0 8px 0;font-size:28px;font-weight:800;color:#ffffff;letter-spacing:-0.5px;font-family:'Outfit',sans-serif;">¡Reserva confirmada con éxito!</h1>
                    <p style="margin:0;color:#cbd5e1;font-size:15px;line-height:1.5;font-family:'Outfit',sans-serif;">Hola <strong style="color:#a78bfa;">{escape(user_name)}</strong>,</p>
                    <p style="margin:4px 0 0 0;color:#94a3b8;font-size:14px;line-height:1.5;font-family:'Outfit',sans-serif;">Tu entrada oficial de Reservent para el evento exclusivo ya está activa.<br>Presenta el pase digital al ingresar al recinto.</p>
                </td>
            </tr>
        </table>

        <!-- Double Ticket Card Container (Fluid Floating Tables - Native Responsive) -->
        <table width="100%" border="0" cellspacing="0" cellpadding="0" align="center" style="max-width:600px; margin-left:auto; margin-right:auto; width:100%;">
            <tr>
                <td align="center" style="padding: 0;">
                    
                    <!-- CARA FRONTAL DEL TICKET (Card 1) -->
                    <table class="col-stack" width="290" border="0" cellspacing="0" cellpadding="0" align="left" style="width:290px; height:527px; background:linear-gradient(135deg, #101323 0%, #080a12 100%); border:1px solid rgba(159, 85, 255, 0.25); border-radius:24px; box-shadow:0 20px 50px rgba(0,0,0,0.4); overflow:hidden; text-align:left; margin-bottom:20px;">
                        <!-- Banner Header -->
                        <tr>
                            <td style="padding:0; height:110px; position:relative; overflow:hidden;">
                                {f'''<div style="height:110px; width:100%; position:relative; overflow:hidden; background-color:#1e1b4b;">
                                    <img src="{banner_src}" alt="Banner del Evento" style="width:100%; height:110px; object-fit:cover; display:block;">
                                    <div style="position:absolute; top:0; left:0; right:0; bottom:0; background:linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.58) 100%); pointer-events:none;"></div>
                                </div>''' if banner_url else f'''<div style="height:110px; width:100%; position:relative; overflow:hidden; background:linear-gradient(135deg, #4f46e5 0%, #a855f7 50%, #06b6d4 100%); display:table; vertical-align:middle; text-align:center;">
                                    <div style="display:table-cell; vertical-align:middle; text-align:center; height:110px; width:100%;">
                                        <span style="font-size:28px;{emoji_font}">🎟️</span>
                                    </div>
                                </div>'''}
                            </td>
                        </tr>
                        <!-- Content Inside Face -->
                        <tr>
                            <td style="padding: 16px 20px 20px; height:390px; vertical-align:top;">
                                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="height:100%;">
                                    <!-- Header: Brand + Status -->
                                    <tr>
                                        <td valign="top" style="padding-bottom:12px; border-bottom:1px dashed rgba(159, 85, 255, 0.2);">
                                            <table width="100%" border="0" cellspacing="0" cellpadding="0">
                                                <tr>
                                                    <td align="left" style="font-size:17px; font-weight:800; color:#ffffff; letter-spacing:-0.02em; font-family:'Outfit',sans-serif;">
                                                        Reservent<span style="color:#8b5cf6;">.</span>
                                                    </td>
                                                    <td align="right">
                                                        <span style="display:inline-block; padding:3px 9px; border-radius:99px; background:rgba({ '16,185,129' if ticket_status == 'ACTIVE' else '148,163,184' if ticket_status == 'USED' else '244,63,94' }, 0.08); color:{status_color}; border:1px solid rgba({ '16,185,129' if ticket_status == 'ACTIVE' else '148,163,184' if ticket_status == 'USED' else '244,63,94' }, 0.3); font-size:10px; font-weight:800; text-transform:uppercase; font-family:'Outfit',sans-serif;">
                                                            ● {status_label}
                                                        </span>
                                                    </td>
                                                </tr>
                                            </table>
                                        </td>
                                    </tr>
                                    
                                    <!-- Body: Title + Info rows -->
                                    <tr>
                                        <td valign="top" style="padding-top:14px; padding-bottom:14px;">
                                            <h3 style="font-size:15px; font-weight:800; color:#ffffff; line-height:1.25; margin:0 0 14px 0; letter-spacing:-0.01em; font-family:'Outfit',sans-serif; text-transform:uppercase;">
                                                {escape(event_name)}
                                            </h3>
                                            
                                            <table width="100%" border="0" cellspacing="0" cellpadding="0">
                                                <!-- Lugar -->
                                                <tr>
                                                    <td style="padding-bottom:10px;">
                                                        <table width="100%" border="0" cellspacing="0" cellpadding="0">
                                                            <tr>
                                                                <td width="30" valign="middle" align="center" style="width:30px; height:30px; border-radius:50%; background:rgba(168,85,247,0.08); border:1px solid rgba(168,85,247,0.2); font-size:12px;">
                                                                    <span style="{emoji_font}">📍</span>
                                                                </td>
                                                                <td style="padding-left:10px;" align="left">
                                                                    <div style="font-size:8px; font-weight:700; letter-spacing:0.05em; color:#64748b; text-transform:uppercase; font-family:'Outfit',sans-serif; margin-bottom:1px;">LUGAR</div>
                                                                    <div style="font-size:11.5px; font-weight:600; color:#f8fafc; font-family:'Outfit',sans-serif;">{escape(event_location)}</div>
                                                                </td>
                                                            </tr>
                                                        </table>
                                                    </td>
                                                </tr>
                                                <!-- Fecha / Hora -->
                                                <tr>
                                                    <td style="padding-bottom:10px;">
                                                        <table width="100%" border="0" cellspacing="0" cellpadding="0">
                                                            <tr>
                                                                <td width="30" valign="middle" align="center" style="width:30px; height:30px; border-radius:50%; background:rgba(168,85,247,0.08); border:1px solid rgba(168,85,247,0.2); font-size:12px;">
                                                                    <span style="{emoji_font}">📅</span>
                                                                </td>
                                                                <td style="padding-left:10px;" align="left">
                                                                    <div style="font-size:8px; font-weight:700; letter-spacing:0.05em; color:#64748b; text-transform:uppercase; font-family:'Outfit',sans-serif; margin-bottom:1px;">FECHA / HORA</div>
                                                                    <div style="font-size:11.5px; font-weight:600; color:#f8fafc; font-family:'Outfit',sans-serif;">{escape(date_label)}</div>
                                                                </td>
                                                            </tr>
                                                        </table>
                                                    </td>
                                                </tr>
                                                <!-- Serial -->
                                                <tr>
                                                    <td>
                                                        <table width="100%" border="0" cellspacing="0" cellpadding="0">
                                                            <tr>
                                                                <td width="30" valign="middle" align="center" style="width:30px; height:30px; border-radius:50%; background:rgba(168,85,247,0.08); border:1px solid rgba(168,85,247,0.2); font-size:12px;">
                                                                    <span style="{emoji_font}">🎟️</span>
                                                                </td>
                                                                <td style="padding-left:10px;" align="left">
                                                                    <div style="font-size:8px; font-weight:700; letter-spacing:0.05em; color:#64748b; text-transform:uppercase; font-family:'Outfit',sans-serif; margin-bottom:1px;">SERIAL</div>
                                                                    <div style="font-size:11.5px; font-weight:700; color:#8b5cf6; font-family:'Outfit',sans-serif;">{escape(ticket_code[:8].upper())}</div>
                                                                </td>
                                                            </tr>
                                                        </table>
                                                    </td>
                                                </tr>
                                            </table>
                                        </td>
                                    </tr>
                                    
                                    <!-- Footer: Dotted boundary + Hint -->
                                    <tr>
                                        <td valign="bottom" style="padding-top:10px; border-top:1px dashed rgba(159, 85, 255, 0.2); text-align:center;">
                                            <div style="font-size:10.5px; font-weight:600; color:#64748b; font-family:'Outfit',sans-serif;">
                                                <span style="{emoji_font}">🔄</span> Toca para ver reverso (QR)
                                            </div>
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                    </table>
                    
                    <!-- CARA TRASERA DEL TICKET (Card 2 - QR & Barcode) -->
                    <table class="col-stack" width="290" border="0" cellspacing="0" cellpadding="0" align="right" style="width:290px; height:527px; background:linear-gradient(135deg, #101323 0%, #080a12 100%); border:1px solid rgba(159, 85, 255, 0.25); border-radius:24px; box-shadow:0 20px 50px rgba(0,0,0,0.4); overflow:hidden; text-align:left; margin-bottom:20px;">
                        <tr>
                            <td style="padding: 20px; height:485px; vertical-align:top;">
                                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="height:100%;">
                                    <!-- Header: Brand + Status -->
                                    <tr>
                                        <td valign="top" style="padding-bottom:12px; border-bottom:1px dashed rgba(159, 85, 255, 0.2);">
                                            <table width="100%" border="0" cellspacing="0" cellpadding="0">
                                                <tr>
                                                    <td align="left" style="font-size:17px; font-weight:800; color:#ffffff; letter-spacing:-0.02em; font-family:'Outfit',sans-serif;">
                                                        Reservent<span style="color:#8b5cf6;">.</span>
                                                    </td>
                                                    <td align="right">
                                                        <span style="display:inline-block; padding:3px 9px; border-radius:99px; background:rgba({ '16,185,129' if ticket_status == 'ACTIVE' else '148,163,184' if ticket_status == 'USED' else '244,63,94' }, 0.08); color:{status_color}; border:1px solid rgba({ '16,185,129' if ticket_status == 'ACTIVE' else '148,163,184' if ticket_status == 'USED' else '244,63,94' }, 0.3); font-size:10px; font-weight:800; text-transform:uppercase; font-family:'Outfit',sans-serif;">
                                                            ● {status_label}
                                                        </span>
                                                    </td>
                                                </tr>
                                            </table>
                                        </td>
                                    </tr>
                                    
                                    <!-- Body: QR + Barcode Containers -->
                                    <tr>
                                        <td valign="middle" align="center" style="padding-top:15px; padding-bottom:15px;">
                                            <div style="font-size:10px; font-weight:800; color:#a78bfa; letter-spacing:1px; text-transform:uppercase; margin-bottom:10px; font-family:'Outfit',sans-serif; text-align:center;">CÓDIGO DE ACCESO</div>
                                            
                                            <!-- QR Container -->
                                            <table border="0" cellspacing="0" cellpadding="0" style="background:#ffffff; border-radius:16px; padding:10px; box-shadow:0 10px 25px rgba(0,0,0,0.3); margin-bottom:12px; margin-left:auto; margin-right:auto;">
                                                <tr>
                                                    <td>
                                                        <img src="cid:qrcode" alt="QR Code" style="width:120px; height:120px; display:block;">
                                                    </td>
                                                </tr>
                                            </table>
                                            
                                            <!-- Barcode Container -->
                                            <table border="0" cellspacing="0" cellpadding="0" style="background:#ffffff; border-radius:10px; padding:6px 10px; box-shadow:0 10px 25px rgba(0,0,0,0.3); width:100%; max-width:210px; margin-bottom:6px; margin-left:auto; margin-right:auto;">
                                                <tr>
                                                    <td align="center">
                                                        <img src="cid:barcode" alt="Barcode" style="width:100%; max-width:190px; height:38px; display:block;">
                                                    </td>
                                                </tr>
                                            </table>
                                            
                                            <!-- Ticket Code text -->
                                            <div style="font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace; font-size:10px; font-weight:700; color:#cbd5e1; letter-spacing:1.2px; text-align:center; margin-top:4px;">
                                                {escape(ticket_code)}
                                            </div>
                                        </td>
                                    </tr>
                                    
                                    <!-- Footer: Emission & Access Dates -->
                                    <tr>
                                        <td valign="bottom" style="padding-top:12px; border-top:1px dashed rgba(159, 85, 255, 0.2);">
                                            <table width="100%" border="0" cellspacing="0" cellpadding="0">
                                                <tr>
                                                    <td align="left" style="font-size:10px; font-weight:700; color:#64748b; font-family:'Outfit',sans-serif; letter-spacing:0.5px;">
                                                        <span style="{emoji_font}">🕒</span> COMPRADO
                                                    </td>
                                                    <td align="right" style="font-size:10px; font-weight:600; color:#cbd5e1; font-family:'Outfit',sans-serif;">
                                                        {escape(formatted_generated_at)}
                                                    </td>
                                                </tr>
                                                {f'''<tr>
                                                    <td align="left" style="padding-top:8px; font-size:10px; font-weight:700; color:#10b981; font-family:'Outfit',sans-serif; letter-spacing:0.5px;">
                                                        <span style="{emoji_font}">✅</span> ACCESO
                                                    </td>
                                                    <td align="right" style="padding-top:8px; font-size:10px; font-weight:700; color:#10b981; font-family:'Outfit',sans-serif;">
                                                        {escape(formatted_used_at)}
                                                    </td>
                                                </tr>''' if ticket_status == 'USED' and formatted_used_at else ''}
                                            </table>
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                    </table>
                    
                </td>
            </tr>
        </table>

        <!-- Purchase & Metadata Details Box (VIP Pass Style) -->
        <table width="100%" border="0" cellspacing="0" cellpadding="0" align="center" style="max-width:600px;background:rgba(255,255,255,0.02);border:1px solid rgba(139,92,246,0.18);border-radius:18px;margin-top:8px;padding:20px;box-shadow:0 15px 35px rgba(0,0,0,0.3);width:100%;">
            <tr>
                <td colspan="2" style="padding-bottom:14px;border-bottom:1px solid rgba(255,255,255,0.06);">
                    <table width="100%" border="0" cellspacing="0" cellpadding="0">
                        <tr>
                            <td align="left">
                                <span style="font-size:13px;font-weight:800;color:#a78bfa;font-family:'Outfit',sans-serif;letter-spacing:0.5px;text-transform:uppercase;">🧾 DETALLES DE TU ADQUISICIÓN</span>
                            </td>
                            <td align="right">
                                <span style="font-size:11px;color:#94a3b8;font-family:'Outfit',sans-serif;">Reserva #{escape(str(reservation_id))}</span>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
            <tr>
                <td width="50%" valign="top" style="padding:16px 8px 12px 0;font-size:13px;color:#cbd5e1;line-height:1.6;font-family:'Outfit',sans-serif;word-break:break-word;">
                    <div style="color:#94a3b8;font-size:10px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;margin-bottom:2px;">👤 COMPRADOR</div>
                    <div style="font-weight:700;color:#ffffff;">{escape(user_name)}</div>
                </td>
                <td width="50%" valign="top" style="padding:16px 0 12px 8px;font-size:13px;color:#cbd5e1;line-height:1.6;font-family:'Outfit',sans-serif;word-break:break-word;">
                    <div style="color:#94a3b8;font-size:10px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;margin-bottom:2px;">💳 TRANSACCIÓN</div>
                    <div style="font-weight:700;color:#ffffff;">ID #{escape(str(payment_id))}</div>
                </td>
            </tr>
            <tr>
                <td width="50%" valign="top" style="padding:12px 8px 0 0;font-size:13px;color:#cbd5e1;line-height:1.6;font-family:'Outfit',sans-serif;word-break:break-word;">
                    <div style="color:#94a3b8;font-size:10px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;margin-bottom:2px;">🎟️ CANTIDAD</div>
                    <div style="font-weight:700;color:#ffffff;">{quantity} entrada(s)</div>
                </td>
                <td width="50%" valign="top" style="padding:12px 0 0 8px;font-size:13px;color:#cbd5e1;line-height:1.6;font-family:'Outfit',sans-serif;word-break:break-word;">
                    <div style="color:#94a3b8;font-size:10px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;margin-bottom:2px;">💰 TOTAL PAGADO</div>
                    <div style="font-weight:800;color:#10b981;font-size:15px;">{escape(amount_str)}</div>
                </td>
            </tr>

            <!-- Action Buttons Row -->
            <tr>
                <td colspan="2" style="padding-top:24px;">
                    <table width="100%" border="0" cellspacing="0" cellpadding="0">
                        <tr>
                            <td align="center">
                                <a href="http://localhost:8000/api/tickets/{ticket_code}/download" style="display:inline-block;width:100%;max-width:320px;text-align:center;padding:16px 0;background:linear-gradient(90deg, #7c3aed 0%, #06b6d4 100%);color:#ffffff;text-decoration:none;font-weight:800;border-radius:14px;font-size:15px;font-family:'Outfit',sans-serif;box-shadow:0 8px 25px rgba(124,58,237,0.3);letter-spacing:0.5px;text-transform:uppercase;">📥 Descargar PDF VIP</a>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>

        <!-- Footer -->
        <table width="100%" border="0" cellspacing="0" cellpadding="0" align="center" style="max-width:620px;margin-top:36px;text-align:center;width:100%;">
            <tr>
                <td style="font-size:12.5px;color:#cbd5e1;line-height:1.6;font-family:'Outfit',sans-serif;">
                    <strong style="color:#ffffff;font-size:18px;">Reservent<span style="color:#8b5cf6;">.</span></strong><br>
                    ¿Tienes dudas sobre los accesos o la reserva?<br>
                    Contáctanos en <a href="mailto:soporte@reservent.com" style="color:#c084fc;text-decoration:none;font-weight:600;">soporte@reservent.com</a> o visita nuestro <a href="#" style="color:#c084fc;text-decoration:none;font-weight:600;">centro de ayuda</a>.
                </td>
            </tr>
            <tr>
                <td style="padding-top:32px;font-size:10px;color:#475569;font-family:'Outfit',sans-serif;">
                    &copy; 2026 Reservent. Todos los derechos reservados.<br>
                    Este es un correo automático enviado por el portal de reservas transaccionales de Reservent. Por favor, no respondas a este mensaje.
                </td>
            </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>"""

    return send_email(to_email, subject, text, html, inline_attachments)

