---
name: good-readme
description: "Create, audit, or improve repository README files and their visual presentation. Covers README structure, audience and source-grounded accuracy, quality checks, visual direction, pure SVG, hybrid and animated assets, and GitHub rendering constraints. Use when creating, rewriting, auditing, or beautifying a README, writing installation and usage sections, or designing README heroes, badges, diagrams, and motion assets."
license: MIT
metadata:
  origin: in-project
  credits: "Merges oil-oil/beautify-github-readme, banesullivan/README, and adewale/good-readme; see references/credits.md"
---

# good-readme

A README is the front door to a project. It should answer three questions in
under 30 seconds: **what is this, why should I care, and how do I use it?**
Every section earns its place by serving a reader's real need.

This skill merges three complementary approaches:

- **Bane Sullivan's README recipe** (`banesullivan/README`, CC0) — friendly,
  approachable copy, Highlights, Overview, Authors, and a fill-in template.
- **Adewale's good-readme** (`adewale/good-readme`, MIT) — source-grounded
  audits, API/CLI drift checks, and evidence-backed corrections.
- **oil-oil's beautify-github-readme** (`oil-oil/beautify-github-readme`, MIT)
  — project-native visual direction, pure SVG production, hybrid composition,
  and opt-in GitHub-safe motion.

## Modes

Pick exactly one mode before editing. If the request is ambiguous, ask one
compact question instead of guessing.

- **Create** — write a README from scratch for a project that has none.
- **Improve / audit** — review an existing README, fix drift first, then
  structure and clarity. An audit-only request reports findings without edits.
- **Beautify — README mode** — reshape reading order, copy hierarchy, proof,
  and visuals together. Use the smallest change that produces a real
  improvement.
- **Beautify — asset-only mode** — produce only the requested visual assets
  (hero, section headers, diagrams, badges, motion). Do not edit README text
  or embeds unless the user approves separately.

For visual assets with meaningful motion, ask whether the user wants static
SVG or a GitHub-safe GIF (keeping the SVG as the editable fallback). GIF is
opt-in and never the default.

## Core principles

1. **Lead with value** — the title, one-liner, and Highlights or opening
   paragraph tell a newcomer what the project does and why it matters.
2. **Source beats memory** — verify every import, command, flag, config key,
   and version against current source and manifests before writing it.
3. **Show, don't tell** — real examples, outputs, and screenshots beat
   paragraph descriptions of features.
4. **Be honest about scope** — state what the project does and does not do.
   Never invent adoption, benchmarks, compatibility, testimonials, or proof.
5. **Respect the reader's time** — keep paragraphs short, omit boilerplate,
   and put the shortest install-and-use path near the top.
6. **Link, don't duplicate** — deep API reference belongs in `docs/`; point
   there instead of copying it into the README.
7. **Write for the average user** — assume curiosity, not prior knowledge of
   the codebase; save developer build instructions for the bottom or a
   dedicated guide.
8. **Design with restraint** — visuals should look native to this project,
   not to a template. Keep essential facts in Markdown so the README still
   works when images fail.

## Create or improve workflow

### 1. Gather source-grounded facts

- Read the project source, manifests (`pyproject.toml`, `package.json`,
  `Cargo.toml`, `go.mod`), CLI/entry points, config schemas, tests, CI, and
  existing docs.
- Extract every README import, function, class, command, flag, option, and
  config key you plan to mention.
- Confirm each exists in current source with the right signature and path.
- Ask, when the answer is not obvious: **"Who is this README for, and what is
  the one thing you want them to understand?"**

For an existing README, run the full drift protocol in
[`references/source-grounding.md`](references/source-grounding.md) and present
findings with the source file or manifest that proves each correction before
rewriting. Report a compact "Source checked" table for drift findings.

### 2. Choose the story and structure

Default sequence:

```text
Title + one-liner → badges (only useful ones) → Highlights
→ Overview / What & Why → Installation → Usage / Quick start
→ Core capabilities (optional) → Docs links → Contributing / feedback
→ License / Authors
```

Adapt, do not pad. Use [`references/anatomy.md`](references/anatomy.md) for
section-by-section guidance and [`references/readme-template.md`](references/readme-template.md)
as a starting template. Omit by default unless asked: local test commands,
internal or AI-agent command lists, directory trees, flag/API dumps, and deep
implementation notes.

### 3. Write the copy

- **Title**: clear and descriptive, not clever.
- **One-liner**: what + why in plain language.
- **Highlights**: 3–6 bullets naming the most appealing user-facing outcomes.
  Friendly emoji in section headings are welcome when they fit the project's
  tone; never use emoji to replace meaning.
- **Overview**: 2–4 sentences on what it does, how it works, who made it, and
  where it fits. Include an **Authors** subsection or footer credit.
- **Installation**: show the actual ecosystem install command, one line for
  the common case, plus minimum runtime/platform requirements. Do not start
  with `git clone` or build-from-source steps; link development instructions
  near the bottom.
- **Usage**: 1–3 minimal, real, copy-pasteable examples. Use fenced code
  blocks with language tags. Show what success looks like — text output,
  screenshot, or short snippet.
- **Further reading**: link docs, examples, changelog, discussions, and
  contributing guide rather than repeating them.

Keep paragraphs to 3–4 sentences, lead with the conclusion, use active voice,
and name concrete actors. Remove throat-clearing openers, hollow adverbs,
binary-contrast scaffolding, and generic marketing language. See
[`references/anti-patterns.md`](references/anti-patterns.md).

### 4. Design the visual layer (optional, high impact)

If the project benefits from custom visuals, read
[`references/visual-direction.md`](references/visual-direction.md) and
[`references/project-native-hero.md`](references/project-native-hero.md).
Freeze a small art-direction spec before drawing:

```text
Audience:
One-sentence value:
Primary proof:
First successful action:
Palette: background / foreground / primary / accent / muted
Typography: system stack / display / section / body scale
Shape: radius / stroke / spacing
Motif: one recurring project-specific cue
Composition: calm / editorial / technical / playful / cinematic
```

Visual production rules:

- **Pure SVG is the default** for heroes, section headers, diagrams, badges,
  and deterministic modules. Read
  [`references/github-readme-canvas.md`](references/github-readme-canvas.md)
  and [`references/svg-production.md`](references/svg-production.md).
- **Hybrid composition** (SVG layout plus generated raster subject) requires
  explicit user choice; read
  [`references/hybrid-svg-production.md`](references/hybrid-svg-production.md).
- **Motion** requires explicit opt-in; read
  [`references/motion-production.md`](references/motion-production.md) and use
  `scripts/render_motion_gif.py`.
- Use a 1200-unit-wide `viewBox`, `width="100%"` embeds, system fonts, rounded
  consistent containers, and semantic alt text. Judge text at 900px desktop
  and 360px mobile render widths. Do not rely on scripts, `foreignObject`,
  remote fonts, remote images inside SVG, or essential CSS/animation that
  GitHub strips.
- Store repository visuals under `assets/readme/` with lowercase hyphenated
  names. Keep editable SVG sources for generated raster or animated assets.
- Prefer real screenshots, outputs, logos, and artifacts over decorative
  generated material. Use PNG/WebP for screenshots and photos; use GIF only
  for approved motion that must play on GitHub.

### 5. Audit and verify

Run the image and SVG audit script:

```bash
uv run scripts/audit_readme.py path/to/README.md
```

It checks local image references, HTML alt text, SVG `viewBox`, and unsafe SVG
features. Then verify:

- [ ] A newcomer can answer "what is this, can I use it, who made this, how do
      I learn more?" without scrolling far.
- [ ] Every command, import, flag, and config key exists in current source;
      examples are tested or their untested status is stated.
- [ ] Quick-start reaches a working result in at most 5 steps.
- [ ] Installation matches the ecosystem and states minimum requirements.
- [ ] No walls of text, unfilled template placeholders, or duplicated docs.
- [ ] Links resolve; images exist with useful alt text; rendering is checked
      in light and dark modes and at narrow widths.
- [ ] License is stated; contributing/feedback path is present if accepting
      contributions.
- [ ] Visuals remain legible at 900px desktop and 360px mobile widths; the
      README is still useful if images fail.
- [ ] For asset-only work, the README is unchanged unless embedding was
      approved.

Use [`references/quality-checklist.md`](references/quality-checklist.md) for
scoring criteria and [`references/anti-patterns.md`](references/anti-patterns.md)
for failure patterns. Present the local preview and diff before finalizing;
commit, push, or open PRs only when explicitly asked.

For examples of effective READMEs and further reading, see
[`references/examples.md`](references/examples.md). Attribution and upstream
licenses for this merged skill are recorded in
[`references/credits.md`](references/credits.md).
