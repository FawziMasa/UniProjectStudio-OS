"""Exercise staged changes in disposable repositories using synthetic fixtures."""

import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class RepositoryTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.repo = Path(temp.name)
        self.git("init", "-q")
        for name in ("LICENSE", ".gitignore", "README.md", "AGENTS.md",
                     "PROJECT_STATUS.md", "ROADMAP.md", "CHANGELOG.md", "CONTRIBUTING.md"):
            (self.repo / name).write_bytes((ROOT / name).read_bytes())
        self.git("add", ".")

    def git(self, *args):
        subprocess.run(["git", *args], cwd=self.repo, check=True)

    def check(self, expected_error=None):
        result = subprocess.run(
            [sys.executable, ROOT / "scripts/check_repository.py"],
            cwd=self.repo, text=True, capture_output=True,
        )
        self.assertEqual(result.returncode, int(bool(expected_error)), result.stderr)
        if expected_error:
            self.assertIn(expected_error, result.stderr)

    def test_template_and_unstaged_changes(self):
        (self.repo / ".env.example").write_text("EXAMPLE=\n")
        self.git("add", ".env.example")
        (self.repo / "LICENSE").write_text("unstaged")
        self.check()

    def test_license_edit(self):
        (self.repo / "LICENSE").write_text("changed")
        self.git("add", "LICENSE")
        self.check("original MIT LICENSE")

    def test_missing_roadmap(self):
        self.git("rm", "--cached", "ROADMAP.md")
        self.check("ROADMAP.md")

    def test_empty_status(self):
        (self.repo / "PROJECT_STATUS.md").write_text("  \n")
        self.git("add", "PROJECT_STATUS.md")
        self.check("PROJECT_STATUS.md")

    def test_staged_content_even_if_worktree_changed(self):
        path = self.repo / "public.md"
        for sample in ("ghp_" + "x" * 36, "-----BEGIN " + "PRIVATE KEY-----",
                       "mysql://" + "synthetic:fixture@localhost",
                       "# INTERNAL MASTER " + "ENGINEERING BLUEPRINT"):
            with self.subTest(marker=sample[:3]):
                path.write_text(sample)
                self.git("add", "public.md")
                path.write_text("clean working copy")
                result = subprocess.run(
                    [sys.executable, ROOT / "scripts/check_repository.py"],
                    cwd=self.repo, text=True, capture_output=True,
                )
                self.assertEqual(result.returncode, 1)
                self.assertIn("public.md", result.stderr)
                self.assertNotIn(sample, result.stdout + result.stderr)

    def test_forced_additions(self):
        for path in (".env.local", "records.sqlite3-wal", "client.key",
                     "confidential/notes with spaces.md", "backups/data.sql",
                     "local-export.csv", "internal/plan.md", "AUTH.env"):
            with self.subTest(path=path):
                file = self.repo / path
                file.parent.mkdir(exist_ok=True)
                file.write_text("synthetic fixture")
                self.git("add", "-f", path)
                self.check(path)


if __name__ == "__main__":
    unittest.main()
