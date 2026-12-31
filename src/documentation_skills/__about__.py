"""Version information for Documentation Skills."""

from __future__ import annotations

from importlib.metadata import PackageNotFoundError, version

__title__ = "documentation_skills"
__description__ = "Agent skills for clear project documentation, READMEs, Mermaid diagrams, and scientific figures."
__author__ = "Jan Reimes"
__email__ = "github@jan-reimes.de"
__license__ = "MIT"
__copyright__ = "Copyright 2026, Jan Reimes"

try:
    __version__ = version("documentation-skills")
except PackageNotFoundError:  # pragma: no cover - installed packages always have metadata
    __version__ = "0.0.0"  # Fallback for development mode
