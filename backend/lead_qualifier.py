import re
from collections.abc import Mapping


_EMAIL_PATTERN = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")
_PHONE_FORMAT_PATTERN = re.compile(r"^\+?[\d\s().-]+$")
_SCORES = {"hot": 90, "warm": 60, "cold": 20}


def score_lead(payload: Mapping[str, object]) -> dict[str, object]:
    """Validate a lead and classify it using budget and timeline rules only."""
    if not isinstance(payload, Mapping):
        payload = {}

    name = payload.get("name")
    email = payload.get("email")
    phone = payload.get("phone") or payload.get("whatsapp")
    if not phone:
        phone = payload.get("phone_whatsapp")

    name_is_valid = isinstance(name, str) and bool(name.strip())
    email_is_valid = (
        isinstance(email, str)
        and bool(_EMAIL_PATTERN.fullmatch(email.strip()))
    )
    phone_is_valid = False
    if isinstance(phone, str):
        normalized_phone = phone.strip()
        digits = re.sub(r"\D", "", normalized_phone)
        phone_is_valid = (
            bool(_PHONE_FORMAT_PATTERN.fullmatch(normalized_phone))
            and 7 <= len(digits) <= 15
        )

    budget = payload.get("budget")
    timeline = payload.get("timeline")
    reasons: list[str] = []

    if budget == "Above ₹5,000" and timeline == "Immediate":
        tier = "hot"
        reasons.append("Above ₹5,000 budget and immediate timeline.")
    elif timeline == "Just Exploring" or budget == "Below ₹3,000":
        tier = "cold"
        if budget == "Below ₹3,000":
            reasons.append("Budget is below ₹3,000.")
        if timeline == "Just Exploring":
            reasons.append("Timeline is just exploring.")
    elif (
        budget == "₹3,000 – ₹5,000"
        and timeline in ("Immediate", "Within 2 Weeks")
    ) or (budget == "Above ₹5,000" and timeline == "Within 2 Weeks"):
        tier = "warm"
        reasons.append("Budget and active timeline indicate a warm lead.")
    else:
        tier = "cold"
        reasons.append("Budget or timeline does not match an active lead tier.")

    if not name_is_valid:
        reasons.append("Name is required.")
    if not email_is_valid:
        reasons.append("A valid email address is required.")
    if not phone_is_valid:
        reasons.append("A valid phone or WhatsApp number is required.")

    return {
        "tier": tier,
        "score": _SCORES[tier],
        "reasons": reasons,
        "is_valid": name_is_valid and email_is_valid and phone_is_valid,
    }
