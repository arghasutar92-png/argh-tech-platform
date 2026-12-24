# Argh Tech lead backend

Install dependencies and run the local API from the repository root:

```bash
python -m pip install -r backend/requirements.txt
python -m uvicorn backend.app:app --host 127.0.0.1 --port 8000
```

The Next.js server uses `LEAD_BACKEND_URL` as the FastAPI base URL. It defaults
to `http://127.0.0.1:8000`. Set `LEAD_WEBHOOK_URL` in the server environment to
forward hot/warm alert payloads; forwarding is not attempted when unset.
`LEAD_ALERT_EMAIL` is currently a notification stub only.

Each accepted lead is appended to the ignored runtime file
`backend/leads_log.jsonl`, created with owner-only permissions. A record has
this shape:

```json
{
  "record_id": "<generated id>",
  "created_at": "<UTC ISO-8601 timestamp>",
  "lead": {
    "name": "<lead name>",
    "email": "<lead email>",
    "phone": "<phone or WhatsApp>",
    "budget": "<approved budget tier>",
    "timeline": "<approved timeline>",
    "service": "<approved service>"
  },
  "qualification": {
    "tier": "cold",
    "score": 20,
    "reasons": ["<deterministic scoring reason>"]
  },
  "alert_payload": null
}
```

Hot and warm records contain an `alert_payload` with an encoded WhatsApp summary
URL and notification-stub status. Repeated phone/email and service combinations
within 15 minutes return a duplicate result instead of appending another record.
