import json
import os
import re
import threading
from collections.abc import Mapping
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any
from urllib.parse import urlencode
from uuid import uuid4


_LOG_PATH = Path(__file__).with_name("leads_log.jsonl")
_DEDUPLICATION_WINDOW = timedelta(minutes=15)
_LOG_LOCK = threading.Lock()


def _normalized_phone(value: str) -> str:
    return re.sub(r"\D", "", value)


def _build_alert_payload(
    lead: dict[str, str],
    tier: str,
    score: int,
    record_id: str,
) -> dict[str, Any]:
    summary = "\n".join(
        [
            f"New {tier.upper()} Argh Tech lead",
            f"Name: {lead['name']}",
            f"Service: {lead['service']}",
            f"Budget: {lead['budget']}",
            f"Timeline: {lead['timeline']}",
            f"Score: {score}",
            f"Email: {lead['email']}",
            f"Phone/WhatsApp: {lead['phone']}",
        ]
    )
    webhook_configured = bool(os.environ.get("LEAD_WEBHOOK_URL"))
    email_configured = bool(os.environ.get("LEAD_ALERT_EMAIL"))

    return {
        "event": "lead.qualified",
        "record_id": record_id,
        "tier": tier,
        "score": score,
        "summary": summary,
        "whatsapp_summary_url": (
            "https://wa.me/917063684875?" + urlencode({"text": summary})
        ),
        "notification_stubs": {
            "webhook": {
                "configured": webhook_configured,
                "status": "configured_not_sent"
                if webhook_configured
                else "not_configured",
            },
            "email": {
                "configured": email_configured,
                "status": "stub_only" if email_configured else "not_configured",
            },
        },
    }


def _find_recent_duplicate(
    log_path: Path,
    lead: dict[str, str],
    now: datetime,
) -> dict[str, Any] | None:
    if not log_path.exists():
        return None

    normalized_email = lead["email"].strip().casefold()
    normalized_phone = _normalized_phone(lead["phone"])
    normalized_service = lead["service"].strip().casefold()

    with log_path.open(encoding="utf-8") as log_file:
        for line_number, line in enumerate(log_file, start=1):
            if not line.strip():
                continue
            try:
                record = json.loads(line)
                if not isinstance(record, dict) or not isinstance(
                    record.get("lead"), dict
                ):
                    raise ValueError("Record must contain a lead object.")
                previous_lead = record["lead"]
                created_at = datetime.fromisoformat(record["created_at"])
            except (json.JSONDecodeError, KeyError, TypeError, ValueError) as error:
                raise ValueError(
                    f"Invalid lead log record at line {line_number}."
                ) from error

            if created_at.tzinfo is None:
                created_at = created_at.replace(tzinfo=timezone.utc)
            age = now - created_at.astimezone(timezone.utc)
            same_service = (
                str(previous_lead.get("service", "")).strip().casefold()
                == normalized_service
            )
            same_contact = (
                (
                    bool(normalized_email)
                    and str(previous_lead.get("email", "")).strip().casefold()
                    == normalized_email
                )
                or (
                    bool(normalized_phone)
                    and _normalized_phone(
                        str(previous_lead.get("phone", ""))
                    )
                    == normalized_phone
                )
            )
            if (
                same_service
                and same_contact
                and timedelta(0) <= age <= _DEDUPLICATION_WINDOW
            ):
                return record

    return None


def log_and_alert_lead(
    payload: Mapping[str, object],
    score_result: Mapping[str, object],
    *,
    log_path: Path | None = None,
) -> dict[str, Any]:
    """Append a validated lead once and prepare an alert for hot or warm leads."""
    if score_result.get("is_valid") is not True:
        raise ValueError("Only validated leads can be logged.")

    tier = score_result.get("tier")
    score = score_result.get("score")
    if (
        not isinstance(tier, str)
        or tier not in {"hot", "warm", "cold"}
        or not isinstance(score, int)
    ):
        raise ValueError("Lead score result is invalid.")

    phone = payload.get("phone") or payload.get("whatsapp")
    lead: dict[str, str] = {}
    for field in ("name", "email", "budget", "timeline", "service"):
        value = payload.get(field)
        if not isinstance(value, str) or not value.strip():
            raise ValueError(f"Lead field '{field}' is required.")
        lead[field] = value.strip()
    if not isinstance(phone, str) or not phone.strip():
        raise ValueError("Lead field 'phone' is required.")
    lead["phone"] = phone.strip()

    phone_digits = _normalized_phone(lead["phone"])
    if (
        not re.fullmatch(r"\+?[\d\s().-]+", lead["phone"])
        or not 7 <= len(phone_digits) <= 15
    ):
        raise ValueError("Lead phone must contain 7 to 15 digits.")

    reasons = score_result.get("reasons")
    if not isinstance(reasons, list) or not all(
        isinstance(reason, str) for reason in reasons
    ):
        raise ValueError("Lead score reasons are invalid.")

    destination = log_path or _LOG_PATH
    now = datetime.now(timezone.utc)
    with _LOG_LOCK:
        duplicate = _find_recent_duplicate(destination, lead, now)
        if duplicate is not None:
            return {
                "logged": False,
                "duplicate": True,
                "record_id": duplicate["record_id"],
                "tier": tier,
                "score": score,
                "alert_payload": None,
            }

        record_id = uuid4().hex
        alert_payload = (
            _build_alert_payload(lead, tier, score, record_id)
            if tier in {"hot", "warm"}
            else None
        )
        record: dict[str, Any] = {
            "record_id": record_id,
            "created_at": now.isoformat(),
            "lead": lead,
            "qualification": {
                "tier": tier,
                "score": score,
                "reasons": reasons,
            },
            "alert_payload": alert_payload,
        }

        destination.parent.mkdir(parents=True, exist_ok=True)
        descriptor = os.open(
            destination,
            os.O_APPEND | os.O_CREAT | os.O_WRONLY,
            0o600,
        )
        with os.fdopen(descriptor, "a", encoding="utf-8") as log_file:
            os.fchmod(log_file.fileno(), 0o600)
            log_file.write(json.dumps(record, ensure_ascii=False) + "\n")

    return {
        "logged": True,
        "duplicate": False,
        "record_id": record_id,
        "tier": tier,
        "score": score,
        "alert_payload": alert_payload,
    }
