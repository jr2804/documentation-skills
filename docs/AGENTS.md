# docs/ AGENTS

## Purpose

Publish the user-facing Zensical site for Documentation Skills: overview,
authoring, publishing, API reference, contribution, and community pages.

## Ownership

- `docs/` owns the Markdown pages and their `nav` wiring in `zensical.toml`.
- `README.md` remains the overview source of truth and is included into
  `docs/index.md` with `--8<-- "README.md"`.
- `scripts/gen_credits.py` generates the credits list rendered by
  `docs/credits.md`.

## Local Contracts

- Register every page in `nav` in `zensical.toml` and give it a frontmatter
  `title`.
- Render the public package API from `docs/reference/api.md` with mkdocstrings
  (`::: documentation_skills`).
- Include root `README.md` and `LICENSE` through snippets instead of copying
  them.
- Follow `skills/project-docs/SKILL.md` for Diátaxis structure, dense tables,
  diagrams, and prose style.

## Work Guidance

- Update `README.md` and `docs/` together when install commands, tasks, or
  skillset behavior change.
- Verify code examples against `pyproject.toml`,
  `.config/mise/conf.d/*.toml`, and source before editing.
- Keep paragraphs to 3–4 sentences and prefer tables or Mermaid diagrams for
  option matrices and flows.

## Verification

```bash
mise docs           # build the Zensical site
mise run format-md  # lint and format Markdown with rumdl
```

## Child DOX Index

No child `AGENTS.md` files live below `docs/`.
