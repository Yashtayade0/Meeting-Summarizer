"""Tests for API endpoints."""

from pathlib import Path


class TestHealthEndpoint:
    def test_health_check(self, client):
        resp = client.get("/health")
        assert resp.status_code == 200
        assert resp.json()["status"] == "ok"


class TestUploadEndpoint:
    def test_upload_valid_wav(self, client, sample_wav: Path):
        with open(sample_wav, "rb") as f:
            resp = client.post(
                "/upload",
                files={"file": ("meeting.wav", f, "audio/wav")},
                data={"title": "Test Meeting"},
            )
        assert resp.status_code == 202
        data = resp.json()
        assert data["title"] == "Test Meeting"
        assert data["status"] == "transcribing"

    def test_upload_invalid_extension(self, client, tmp_path: Path):
        txt_file = tmp_path / "notes.txt"
        txt_file.write_text("not audio")
        with open(txt_file, "rb") as f:
            resp = client.post(
                "/upload",
                files={"file": ("notes.txt", f, "text/plain")},
            )
        assert resp.status_code == 400

    def test_upload_default_title(self, client, sample_wav: Path):
        with open(sample_wav, "rb") as f:
            resp = client.post(
                "/upload",
                files={"file": ("standup_2026.wav", f, "audio/wav")},
            )
        assert resp.status_code == 202
        assert resp.json()["title"] == "standup_2026"


class TestMeetingsEndpoints:
    def _create(self, client, sample_wav):
        with open(sample_wav, "rb") as f:
            resp = client.post(
                "/upload",
                files={"file": ("m.wav", f, "audio/wav")},
                data={"title": "Sprint Review"},
            )
        return resp.json()["id"]

    def test_list_empty(self, client):
        resp = client.get("/meetings")
        assert resp.status_code == 200
        assert resp.json()["total"] == 0

    def test_list_with_data(self, client, sample_wav):
        self._create(client, sample_wav)
        assert client.get("/meetings").json()["total"] == 1

    def test_get_detail(self, client, sample_wav):
        mid = self._create(client, sample_wav)
        resp = client.get(f"/meetings/{mid}")
        assert resp.status_code == 200
        assert resp.json()["title"] == "Sprint Review"

    def test_not_found(self, client):
        assert client.get("/meetings/bad-id").status_code == 404

    def test_summary_empty(self, client, sample_wav):
        mid = self._create(client, sample_wav)
        resp = client.get(f"/meetings/{mid}/summary")
        assert resp.status_code == 200

    def test_actions_empty(self, client, sample_wav):
        mid = self._create(client, sample_wav)
        resp = client.get(f"/meetings/{mid}/actions")
        assert resp.json()["actions"] == []
