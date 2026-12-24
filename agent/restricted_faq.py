import json
import re
import unicodedata
from pathlib import Path
from typing import Any


with Path(__file__).with_name("faq_knowledge.json").open(encoding="utf-8") as file:
    _KNOWLEDGE: dict[str, Any] = json.load(file)

_FALLBACK = _KNOWLEDGE["fallback_message"]
_GUARDRAILS = _KNOWLEDGE["guardrails"]


def _normalize(value: str) -> str:
    normalized = unicodedata.normalize("NFKC", value).casefold()
    normalized = normalized.replace("₹", " rupee ")
    return re.sub(r"[^a-z0-9]+", " ", normalized).strip()


def _contains_phrase(query: str, phrase: str) -> bool:
    return f" {_normalize(phrase)} " in f" {query} "


def _is_guarded(query: str, original_query: str) -> bool:
    for key in ("prompt_injection_patterns", "blocked_topic_patterns"):
        if any(_contains_phrase(query, phrase) for phrase in _GUARDRAILS[key]):
            return True

    has_pricing_context = any(
        _contains_phrase(query, phrase) for phrase in _GUARDRAILS["pricing_terms"]
    )
    if not has_pricing_context:
        return False

    if any(
        _contains_phrase(query, phrase)
        for phrase in _GUARDRAILS["unverified_pricing_patterns"]
    ):
        return True

    amounts = re.findall(r"\b\d[\d,]*\b", original_query)
    return any(int(amount.replace(",", "")) > 5000 for amount in amounts)


def answer_faq(query: str) -> str:
    """Return an approved FAQ answer or the fixed safe fallback."""
    if not isinstance(query, str) or not query.strip() or len(query) > 1000:
        return _FALLBACK

    normalized_query = _normalize(query)
    if not normalized_query or _is_guarded(normalized_query, query):
        return _FALLBACK

    matched_faqs = [
        faq
        for faq in _KNOWLEDGE["faqs"]
        if any(
            _contains_phrase(normalized_query, term)
            for term in faq["match_terms"]
        )
    ]
    if len(matched_faqs) != 1:
        return _FALLBACK

    return matched_faqs[0]["answer"]
