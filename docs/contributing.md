---
title: Contributing
---

Contributions are welcome. Follow these steps to set up the project, run the
checks, and open a pull request. Participants must follow the
[Code of Conduct](code_of_conduct.md).

## Development Setup

```bash
# Clone the repository
git clone https://github.com/jr2804/documentation-skills.git
cd documentation-skills

# Install the pinned tool versions (node, bun, ruff, ty, rumdl, pyreorder, ...)
# then sync the dev dependencies declared in pyproject.toml.
# (mise install is the mise command that installs the tool versions in
# .config/mise/config.toml; it is NOT a task — `mise dev` is the task that
# syncs Python dev deps.)
mise install
uv sync --dev
# or: mise dev    # composite task that runs `uv sync -U --dev --all-extras --all-groups`
```

## Running Tests

```bash
mise test          # pytest with coverage
```

## Code Quality

```bash
# The single command a contributor should run before opening a PR:
mise all           # skill validation, tests, lint, spell, formatting, Markdown lint, docs

# Individual steps (use these while iterating):
mise lint          # ruff check --fix --unsafe-fixes
mise spell         # codespell
mise typecheck     # static type check (ty)
mise format        # ruff format + ruff check --select I + pyreorder run
mise format-md     # rumdl over Markdown
mise docs          # build the Zensical documentation
```

## Pull Requests

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
