from typing import Literal

from fastapi import FastAPI, HTTPException
from fastapi.responses import JSONResponse
from pydantic import BaseModel, ConfigDict, Field

from backend.lead_logger import log_and_alert_lead
from backend.lead_qualifier import score_lead


Budget = Literal["Below ₹3,000", "₹3,000 – ₹5,000", "Above ₹5,000"]
Timeline = Literal["Immediate", "Within 2 Weeks", "Just Exploring"]
Service = Literal[
    "Landing Page",
    "Smart Lead-Qualifier",
    "Restricted 24/7 AI FAQ Assistant",
    "Auto Lead Logger",
    "Full Package",
]


class LeadPayload(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    name: str = Field(min_length=1, max_length=120)
    email: str = Field(min_length=3, max_length=254)
    phone: str = Field(min_length=7, max_length=32)
    budget: Budget
    timeline: Timeline
    service: Service


app = FastAPI(title="Argh Tech Lead API", version="1.0.0")


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/api/leads/qualify-and-log")
def qualify_and_log(lead: LeadPayload) -> JSONResponse:
    payload = lead.model_dump()
    score_result = score_lead(payload)
    if score_result["is_valid"] is not True:
        raise HTTPException(
            status_code=422,
            detail={
                "message": "Lead validation failed.",
                "reasons": score_result["reasons"],
            },
        )

    try:
        result = log_and_alert_lead(payload, score_result)
    except OSError as error:
        raise HTTPException(
            status_code=503,
            detail="Lead logging is temporarily unavailable.",
        ) from error
    except ValueError as error:
        raise HTTPException(
            status_code=503,
            detail="Lead logger could not process the record.",
        ) from error

    return JSONResponse(
        status_code=200 if result["duplicate"] else 201,
        content={"ok": True, **result},
    )
