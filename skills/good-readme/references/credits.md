# Credits and Attribution

The `good-readme` skill merges and adapts material from three open projects.
All adaptations remain under their respective upstream licenses; the combined
skill is distributed under the MIT license of this repository.

## Upstream projects

### adewale/good-readme

- Repository: <https://github.com/adewale/good-readme>
- Author: Ade
- License: MIT (Copyright (c) 2026 Ade)
- Contributed: create/improve/audit modes, source-grounded API drift
  protocol, quality principles, per-section checklist.

### banesullivan/README

- Repository: <https://github.com/banesullivan/README>
- Author: Bane Sullivan
- License: CC0 1.0 Universal (public domain dedication)
- Contributed: README recipe (Highlights, Overview, Authors, Usage,
  Installation, Feedback), friendly and approachable tone, fill-in template,
  example README list, further reading, and the "documentation is a direct
  reflection of your software" philosophy.

### oil-oil/beautify-github-readme

- Repository: <https://github.com/oil-oil/beautify-github-readme>
- Author: oil-oil
- License: MIT (Copyright (c) 2026 oil-oil)
- Contributed: README vs asset-only modes, visual direction workflow,
  project-native hero guidance, GitHub README canvas rules, pure SVG
  production, hybrid SVG composition, opt-in GitHub-safe motion, showcase
  quality bar, and the `audit_readme.py` / `render_motion_gif.py` scripts.

The copied visual-production references (`content-architecture.md`,
`github-readme-canvas.md`, `hybrid-svg-production.md`, `motion-production.md`,
`project-native-hero.md`, `svg-production.md`, `visual-direction.md`) come
from `oil-oil/beautify-github-readme` and are adapted mainly by adjusting
paths and command examples to use `uv run` and this repository's skill layout.
The `showcase-contribution.md` reference from that project is intentionally
not included because it describes contributing to that specific showcase.

## Merging notes

- `SKILL.md` selects one mode (create, audit/improve, README beautify,
  asset-only beautify) before editing, and combines source-grounding with
  visual design.
- `references/anatomy.md` and `readme-template.md` synthesize Bane Sullivan's
  recipe with source-grounding and modern Markdown practices.
- `references/quality-checklist.md` and `anti-patterns.md` combine audit
  checklists with visual-production pitfalls.
- Scripts keep their original behavior with added PEP 723 metadata so they run
  with `uv run`.
