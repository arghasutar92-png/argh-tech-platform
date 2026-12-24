import json
import stat
import tempfile
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import parse_qs, urlparse

from backend.lead_logger import log_and_alert_lead
from backend.lead_qualifier import score_lead


class LeadLoggerTests(unittest.TestCase):
    def setUp(self) -> None:
        self.temp_dir = tempfile.TemporaryDirectory()
        self.log_path = Path(self.temp_dir.name) / "leads_log.jsonl"
        self.lead = {
            "name": "Test Lead",
            "email": "lead@example.com",
            "phone": "+91 7063684875",
            "budget": "Above ₹5,000",
            "timeline": "Immediate",
            "service": "Landing Page",
        }

    def tearDown(self) -> None:
        self.temp_dir.cleanup()

    def _log(self, lead: dict[str, str] | None = None) -> dict[str, object]:
        payload = lead or self.lead
        return log_and_alert_lead(
            payload,
            score_lead(payload),
            log_path=self.log_path,
        )

    def test_hot_lead_is_logged_with_whatsapp_alert(self) -> None:
        result = self._log()

        self.assertTrue(result["logged"])
        self.assertEqual(result["tier"], "hot")
        alert = result["alert_payload"]
        self.assertIsInstance(alert, dict)
        url = alert["whatsapp_summary_url"]
        self.assertEqual(
            parse_qs(urlparse(url).query)["text"][0].splitlines()[0],
            "New HOT Argh Tech lead",
        )
        self.assertEqual(stat.S_IMODE(self.log_path.stat().st_mode), 0o600)

    def test_same_contact_and_service_is_deduplicated(self) -> None:
        first = self._log()
        duplicate = self._log(
            {
                **self.lead,
                "email": "LEAD@example.com",
                "phone": "+91 (7063) 684875",
            }
        )

        self.assertTrue(first["logged"])
        self.assertTrue(duplicate["duplicate"])
        self.assertEqual(duplicate["record_id"], first["record_id"])
        self.assertEqual(len(self.log_path.read_text(encoding="utf-8").splitlines()), 1)

    def test_different_service_is_not_deduplicated_and_cold_has_no_alert(self) -> None:
        self._log()
        different_service = self._log({**self.lead, "service": "Full Package"})
        cold = {
            **self.lead,
            "budget": "Below ₹3,000",
            "service": "Smart Lead-Qualifier",
        }
        cold_result = self._log(cold)

        self.assertTrue(different_service["logged"])
        self.assertTrue(cold_result["logged"])
        self.assertIsNone(cold_result["alert_payload"])
        self.assertEqual(len(self.log_path.read_text(encoding="utf-8").splitlines()), 3)

    def test_same_contact_after_deduplication_window_is_logged_again(self) -> None:
        self._log()
        record = json.loads(self.log_path.read_text(encoding="utf-8"))
        expired_at = datetime.now(timezone.utc) - timedelta(minutes=16)
        record["created_at"] = expired_at.isoformat()
        self.log_path.write_text(json.dumps(record) + "\n", encoding="utf-8")

        result = self._log()

        self.assertTrue(result["logged"])
        self.assertEqual(len(self.log_path.read_text(encoding="utf-8").splitlines()), 2)


if __name__ == "__main__":
    unittest.main()
