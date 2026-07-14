"""Tests for the action_parser module."""

import json
import pytest
from app.services.action_parser import parse_summary_response


class TestParseSummaryResponse:
    def test_valid_json(self):
        raw = json.dumps({
            "overview": "Team discussed Q3 goals.",
            "decisions": ["Adopt microservices", "Hire 2 engineers"],
            "action_items": [
                {"task": "Draft RFC", "owner": "Alice", "deadline": "2026-07-20", "status": "pending"},
                {"task": "Post jobs", "owner": "Bob", "deadline": "Not specified", "status": "pending"},
            ],
        })
        result = parse_summary_response(raw)
        assert len(result["decisions"]) == 2
        assert len(result["action_items"]) == 2
        assert result["action_items"][0]["owner"] == "Alice"

    def test_code_block_wrapped(self):
        raw = '```json\n{"overview":"hi","decisions":[],"action_items":[]}\n```'
        assert parse_summary_response(raw)["overview"] == "hi"

    def test_trailing_comma(self):
        raw = '{"overview":"ok","decisions":["a",],"action_items":[]}'
        assert parse_summary_response(raw)["decisions"] == ["a"]

    def test_missing_fields(self):
        result = parse_summary_response('{"overview":"meeting happened"}')
        assert result["decisions"] == []
        assert result["action_items"] == []

    def test_string_action_items(self):
        raw = json.dumps({"overview": "ok", "decisions": [], "action_items": ["Call client", "Send report"]})
        result = parse_summary_response(raw)
        assert len(result["action_items"]) == 2
        assert result["action_items"][0]["owner"] == "Unassigned"

    def test_invalid_json_raises(self):
        with pytest.raises(ValueError, match="Invalid JSON"):
            parse_summary_response("not json")

    def test_decisions_as_string(self):
        raw = '{"overview":"ok","decisions":"single decision","action_items":[]}'
        assert parse_summary_response(raw)["decisions"] == ["single decision"]
