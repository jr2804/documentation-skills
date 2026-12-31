"""Lean tests for the good-readme audit script."""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "audit_readme.py"


def run_audit(readme: Path) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        [sys.executable, str(SCRIPT), str(readme)],
        check=False,
        capture_output=True,
        text=True,
    )


def test_audit_passes_clean_readme(tmp_path: Path) -> None:
    readme = tmp_path / "README.md"
    readme.write_text("# Demo\n\nText only.\n", encoding="utf-8")
    result = run_audit(readme)
    assert result.returncode == 0, result.stdout
    assert "OK: image references and SVG basics passed" in result.stdout


def test_audit_reports_missing_image(tmp_path: Path) -> None:
    readme = tmp_path / "README.md"
    readme.write_text("# Demo\n\n![Missing](missing.png)\n", encoding="utf-8")
    result = run_audit(readme)
    assert result.returncode == 1
    assert "missing image: missing.png" in result.stdout
