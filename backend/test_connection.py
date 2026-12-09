import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import main


class DatabaseConnectionTests(unittest.TestCase):
    def test_sqlite_does_not_receive_mysql_tls_arguments(self):
        self.assertEqual(main.build_connect_args("sqlite://"), {})

    def test_mysql_accepts_an_explicit_certificate(self):
        with tempfile.TemporaryDirectory() as directory:
            certificate = Path(directory) / "mysql-ca.pem"
            certificate.write_text("test certificate", encoding="utf-8")
            with patch.dict(os.environ, {"DATABASE_SSL_CA": str(certificate)}):
                arguments = main.build_connect_args("mysql+pymysql://user@localhost/database")
            self.assertEqual(arguments["ssl_ca"], str(certificate.resolve()))
            self.assertTrue(arguments["ssl"]["check_hostname"])

    def test_mysql_uses_system_trust_by_default(self):
        arguments = main.build_connect_args("mysql+pymysql://user@localhost/database")
        self.assertTrue(arguments["ssl"]["check_hostname"])
        self.assertNotIn("ssl_disabled", arguments)

    def test_mysql_allows_provider_without_tls_only_when_explicit(self):
        arguments = main.build_connect_args("mysql+pymysql://user@localhost/database?ssl_disabled=true")
        self.assertTrue(arguments["ssl_disabled"])
        self.assertNotIn("ssl", arguments)

    def test_mysql_does_not_treat_false_as_tls_disabled(self):
        arguments = main.build_connect_args("mysql+pymysql://user@localhost/database?ssl_disabled=false")
        self.assertNotIn("ssl_disabled", arguments)
        self.assertTrue(arguments["ssl"]["check_hostname"])

    def test_mysql_ssl_required_keeps_hostname_verification(self):
        arguments = main.build_connect_args("mysql+pymysql://user@localhost/database?ssl_required=true")
        self.assertTrue(arguments["ssl"]["check_hostname"])

    def test_subscription_rate_limit_blocks_the_sixth_attempt(self):
        with main.request_lock:
            main.request_times.clear()
        try:
            self.assertTrue(all(main.first_subscription_allowed() for _ in range(5)))
            self.assertFalse(main.first_subscription_allowed())
        finally:
            with main.request_lock:
                main.request_times.clear()


if __name__ == "__main__":
    unittest.main()
