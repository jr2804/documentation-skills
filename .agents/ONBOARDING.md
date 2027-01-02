# AGENTS.md — ONBOARDING

Read this when starting a new session. After first read, only revisit when
project structure or tooling changes significantly.

## Project

Agent skills for clear project documentation, READMEs, Mermaid diagrams, and scientific figures. Full docs at `README.md` or `docs/`.

## Quick start

```bash
mise dev        # install dependencies and tools
mise test       # run pytest with coverage
mise lint       # ruff check
mise format     # ruff format + isort + pyreorder
mise all        # skill validation, tests, lint, spell, formatting, Markdown lint, docs
```

## Entry points (read these first)

| File / Section | Why |
| -------------- | --- |
| `AGENTS.md` | Root rail — rules + `.agents/` index |
| `.agents/POLICIES.md` | Boundaries, priorities, verification |
| `.agents/FILES.md` | Source-of-truth locations for this package |
| `pyproject.toml` | Dependencies, pytest config, build backend |
| `.copier-answers.yml` | Template answers (regenerated on `copier update`) |

## Layout

- **`src/documentation_skills/`** — primary package source (src layout)
- **`tests/`** — pytest suite (100% coverage gate)
- **`docs/`** — Zensical / MkDocs Material documentation
- **`.config/mise/`** — task runner config (`config.toml` + `conf.d/` fragments)

## Where to dig deeper

- `docs/` — user-facing documentation
- `.agents/HISTORY.md` — past decisions and rationale
- Source-tree AGENTS.md files — local contracts for each area

## Available tools

If MCP dev-features are enabled (`include_mcp_tasks`), the following may be
available after running `mise run add-mcp-servers opencode pi`, which also registers
one `skillsets-<group>` MCP server per skillset file in
`.config/skillsets/conf.d/`:

- **repowise** — architecture overview, risk, health scores, change-risk
- **codegraph** — symbol search, call graphs, dependency maps
- **grepai** — semantic code search by meaning, not text
- **bd / beads** — distributed issue tracker (if `tracking` skill category enabled)
- Various slop/dead-code detectors (see `.config/mise/data/dev-features.csv`)
- Agent skills per feature group (see `.config/skillsets/conf.d/*.toml`)
