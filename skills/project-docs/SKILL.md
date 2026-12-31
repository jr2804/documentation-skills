---
name: project-docs
description: Rules and guidelines for creating, scaffolding, and maintaining high-quality project documentation. Covers MkDocs/Zensical layouts, Diataxis framework, visual-first documentation (Mermaid, reproducible Python/SVG scripts, specification tables), math formulas, content tabs, admonitions, snippets, and Architecture Decision Records (ADRs). Use when creating or restructuring docs/, writing technical references, adding architectural diagrams, or documenting APIs and CLI tools.
metadata:
  origin: in-project
---

# Project Documentation Standards & Guidelines

This skill provides comprehensive guidance for authoring, scaffolding, and maintaining high-quality, scannable, and maintainable project documentation. For repository README files, use the `good-readme` skill; for diagrams, pair this skill with `mermaid-diagrams`.

## Core Philosophy

1. **Context Economy**: Dense, scannable documents beat endless prose. Use visual diagrams, specification tables, and code snippets instead of lengthy paragraphs.
2. **Visual-First Communication**: Prefer Mermaid diagrams, generated vector charts (`scripts/gen_*.py`), and structured tables over descriptive narration.
3. **Diátaxis Structure**: Organize documentation into four distinct quadrants based on user needs: Tutorials (learning), How-To Guides (problem-solving), Reference (information), and Explanation (understanding).
4. **Single Source of Truth**: Keep docs DRY using snippets (`--8<--`), auto-generated API references (`mkdocstrings`), and committed reproducible assets.
5. **Durable Knowledge on Disk**: Record structural decisions as Architecture Decision Records (ADRs) under `docs/architecture/decisions/`.

## Quick Reference to Guides

| Guide | Purpose & Scope |
| ----- | --------------- |
| [`scaffolding.md`](references/scaffolding.md) | Standard `docs/` directory layout, initial template stubs, and navigation configuration (`mkdocs.yml` / `zensical.toml`). |
| [`visual-first.md`](references/visual-first.md) | Mermaid diagram patterns (flowcharts, sequences, state, ERD), reproducible Python SVG generators (`scripts/gen_*.py`), and dense tables. |
| [`math-and-code.md`](references/math-and-code.md) | Math formatting (`$...$` inline, ```` ```math ```` display), snippets (`--8<--`), executable blocks (`python exec="yes"`), and code fences. |
| [`style-and-conciseness.md`](references/style-and-conciseness.md) | Writing tone, paragraph constraints (3–4 sentences max), admonitions (`!!! note`), content tabs (`===`), and scannability. |
| [`stop-slop.md`](references/stop-slop.md) | Eliminating predictable AI writing patterns, throat-clearing openers, binary contrasts, and jargon (integrated from `stop-slop`). |
| [`adr-guide.md`](references/adr-guide.md) | Architecture Decision Record (ADR) formats, lifecycle, naming conventions, and templates. |
| [`deployment.md`](references/deployment.md) | Publishing the docs site on upstream hosts: GitHub Pages (ships in the template), GitLab Pages, Forgejo/Gitea Pages, and common CI failure modes. |
| [`universal-standards.md`](references/universal-standards.md) | Cross-project standards: documentation organization, Markdown conventions, code docstrings, API and tutorial page structure, and maintenance checklist. |

## Workflow Checklist for Documentation Tasks

When writing or updating project documentation:

1. **Determine the Diátaxis Quadrant**:
   - Is the reader learning for the first time? → **Tutorial** (`docs/getting-started/`)
   - Solving a specific real-world problem? → **How-to Guide** (`docs/guides/`)
   - Looking up exact flags, types, or constants? → **Reference** (`docs/reference/`)
   - Seeking architectural understanding or rationale? → **Explanation** (`docs/architecture/`)

2. **Scaffold & Configure Navigation**:
   - Create the Markdown page under the appropriate subdirectory in `docs/`.
   - Register the page in the `nav` list of `mkdocs.yml` or `zensical.toml`.
   - Add the frontmatter header: `---\ntitle: <Page Title>\n---`.

3. **Apply Visual-First Formatting**:
   - Can a process flow be drawn as a Mermaid diagram? → Use ```` ```mermaid ````.
   - Can a quantitative metric or signal curve be plotted? → Write `scripts/gen_<name>.py` and save SVG to `docs/`.
   - Are there parallel parameters, constants, or options? → Format as a Markdown table.

4. **Apply Universal Standards**:
   - Follow the Markdown, docstring, API-page, and tutorial conventions in [`universal-standards.md`](references/universal-standards.md).
   - Use fenced code blocks with language tags, consistent ATX headings, and descriptive link text.

5. **Eliminate AI Slop & Polish Prose**:
   - Strip announcement phrases, adverbs, and throat-clearing openers (see [`stop-slop.md`](references/stop-slop.md)).
   - Ensure active voice and human agency (name components/actors directly).

6. **Verify Standards & Build**:
   - Format with markdown linter: `mise run format-md` (rumdl).
   - Verify build and links in strict mode: `mise run docs` (`mkdocs build --strict`).
