import io
import os
import unittest
from contextlib import redirect_stdout, redirect_stderr
from unittest.mock import patch
from urllib.error import HTTPError

from thrift_hub_ai_worker.worker import Backend, check_credentials


class CredentialTests(unittest.TestCase):
    def setUp(self):
        self.env = patch.dict(os.environ, {
            "SUPABASE_URL": "https://example.supabase.co",
            "SUPABASE_WORKER_SECRET": "sb_secret_test_placeholder",
            "HF_TOKEN": "hf_test_placeholder",
        })
        self.env.start()
        self.addCleanup(self.env.stop)

    def test_modern_key_uses_apikey_not_bearer(self):
        self.assertEqual(Backend().headers, {"apikey": "sb_secret_test_placeholder"})

    @patch("huggingface_hub.HfApi.whoami", return_value={})
    @patch.object(Backend, "rows", return_value=[])
    def test_check_is_read_only(self, rows, whoami):
        with redirect_stdout(io.StringIO()):
            self.assertTrue(check_credentials())
        rows.assert_called_once_with("listing_3d_jobs", {
            "select": "id", "status": "eq.queued", "consent": "eq.true", "limit": "1",
        })
        whoami.assert_called_once_with(token="hf_test_placeholder")

    @patch("huggingface_hub.HfApi.whoami", return_value={})
    @patch.object(Backend, "rows", side_effect=HTTPError("https://example.supabase.co", 401, "private detail", {}, None))
    def test_unauthorized_does_not_leak_or_skip_hf(self, rows, whoami):
        output = io.StringIO()
        with redirect_stdout(output), redirect_stderr(output):
            self.assertFalse(check_credentials())
        self.assertIn("HTTP 401", output.getvalue())
        self.assertIn("identity verified", output.getvalue())
        self.assertNotIn("private detail", output.getvalue())
        self.assertNotIn("test_placeholder", output.getvalue())
        whoami.assert_called_once()

    @patch("huggingface_hub.HfApi.whoami", side_effect=RuntimeError("private detail"))
    @patch.object(Backend, "rows", return_value=[])
    def test_failed_hf_auth_is_sanitized(self, rows, whoami):
        output = io.StringIO()
        with redirect_stdout(output), redirect_stderr(output):
            self.assertFalse(check_credentials())
        self.assertIn("token verification failed", output.getvalue())
        self.assertNotIn("private detail", output.getvalue())
