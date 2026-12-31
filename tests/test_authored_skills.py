"""Validate every authored skill directory in this repository.

Every hand-authored skill under ``skills/`` is checked with the same engine CI
and ``mise run skills-validate`` use, so regressions are caught without
dedicated tests. The skillsets declaration is checked for its expected local
and pinned external sources.
"""

from __future__ import annotations

import tomllib
from pathlib import Path

from documentation_skills.skills import discover_skills, format_issues, validate_repository

EXPECTED_SKILLS = {"good-readme", "mermaid-diagrams", "project-docs", "scientific-figures"}


def test_repository_validates_cleanly() -> None:
    """Every skill directory validates without errors."""
    issues = validate_repository()
    errors = [issue for issue in issues if issue.level == "error"]
    assert not errors, format_issues(errors)


def test_published_skills_are_present() -> None:
    """The repository publishes its four local skills and no example placeholder."""
    names = {skill.name for skill in discover_skills()}
    assert names == EXPECTED_SKILLS, names


def test_documentation_skillset_declares_expected_sources() -> None:
    """The documentation skillset serves local skills plus pinned external packs."""
    data = tomllib.loads(Path("skillsets.toml").read_text(encoding="utf-8"))
    sources = data["skillsets"]["documentation"]["sources"]
    assert sources[0] == "gh:jr2804/documentation-skills"

    external = {source["path"]: source for source in sources[1:]}
    assert set(external) == {
        "gh:plannotator/write-better/write-better",
        "gh:plannotator/effective-html",
    }
    for source in external.values():
        assert source["ref"], source


def test_skills_carry_no_version_metadata() -> None:
    """Frontmatter stays minimal: no version fields, per template decision."""
    for skill in discover_skills():
        assert "version" not in skill.frontmatter, skill.name
