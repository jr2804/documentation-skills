# README Quality Checklist

Score an existing README honestly, cite evidence for factual findings, and fix
inaccuracies before style issues.

## 30-second test

A new visitor should answer these without scrolling far:

- [ ] What is this, and what does it do for me?
- [ ] Can I use it? What is the install/run command?
- [ ] Who made it, and how do I learn more?
- [ ] Does it look active and trustworthy?

## Structure and content

- [ ] Title is clear and descriptive.
- [ ] One-liner states what + why.
- [ ] Highlights or opening copy names real user-facing outcomes.
- [ ] Overview explains what it does, how it works, and who made it.
- [ ] Quick-start reaches a working result in at most 5 steps.
- [ ] Installation matches the project's actual ecosystem and states minimum
      requirements.
- [ ] Every command, import, flag, config key, and version exists in current
      source or manifests; stale examples are fixed or flagged.
- [ ] Code examples are real, tested (or explicitly marked unverified), and
      copy-pasteable with language-tagged fences.
- [ ] No section is pure filler or duplicated from `docs/`.
- [ ] Development/build instructions are linked or moved to the bottom.
- [ ] Contributing/feedback path exists if contributions are welcome.
- [ ] License is stated and linked.
- [ ] No unreplaced placeholders or stale author/project names.

## Clarity and tone

- [ ] Paragraphs stay around 3–4 sentences and lead with the takeaway.
- [ ] Active voice and concrete actors; no throat-clearing or hype.
- [ ] Audience-appropriate; assumes curiosity rather than codebase knowledge.
- [ ] Claims are backed by proof: real output, screenshot, benchmark with
      conditions, or documentation link.
- [ ] Scope and limitations are stated honestly.
- [ ] Headings follow a consistent hierarchy; lists and tables are scannable.

## Visuals and links

- [ ] Every local image exists and has meaningful alt text.
- [ ] Badges add signal and are not decorative noise.
- [ ] Visuals match the project's domain and remain legible at GitHub desktop
      (about 900px) and mobile (about 360px) widths.
- [ ] Essential facts are in Markdown, not baked only into images.
- [ ] SVG assets have a `viewBox`, include `<title>`/`<desc>` where useful,
      and avoid `<script>`, `foreignObject`, remote fonts, and remote images.
- [ ] Light and dark mode contrast is checked.
- [ ] Links resolve; no broken relative paths.
- [ ] For visual-only requests, README text and embeds stay untouched unless
      explicitly approved.

## Automated checks

Run the bundled audit from the skill root:

```bash
uv run scripts/audit_readme.py path/to/README.md
```

It checks local image references, HTML image alt text, SVG `viewBox`, and
unsafe SVG elements. It does not verify links or code behavior; check those
separately.

## Scoring guide (1–10)

| Score | Meaning |
| ----- | ------- |
| 9–10 | Clear, accurate, scannable, well-designed; a newcomer succeeds immediately |
| 7–8 | Solid and useful; minor drift, missing proof, or rough polish |
| 5–6 | Understandable but inconsistent; key sections missing or dated |
| 3–4 | Hard to evaluate or install; significant drift or walls of text |
| 1–2 | Missing essential information, misleading, or unusable |

Report findings grouped as **blocking** (wrong or missing facts), **important**
(structure/clarity gaps), and **polish** (tone, visuals, minor formatting).
Cite the source file or manifest that supports each factual correction.
