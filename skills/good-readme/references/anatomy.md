# README Anatomy

A high-quality README is an elevator pitch plus a working quick-start. Use the
sections a project needs, in the order a new reader needs them; delete every
section that does not serve a real reader.

## Section-by-section guidance

### Title and one-liner

- Use the project name as the title. Prefer clear over clever.
- Immediately follow with one sentence that states **what it is** and **why it
  matters** in plain language.
- Badges belong here only when they communicate something useful: build/CI
  status, latest release, supported Python versions, license. Skip decorative
  badge walls.

### Highlights

A short bulleted list near the top is one of the highest-return sections.
Name 3–6 concrete selling points or outcomes, not internal implementation
details.

- Good: "Validate every skill in one command"
- Weak: "Uses an extensible plugin architecture"

### Overview / What & Why

Two to four sentences explaining what the software does, how it works at a
high level, who made it, and where it fits in the ecosystem. Mention what it
does **not** do when that prevents wasted time. Friendly section emojis are
welcome when they match the project's tone; they should never substitute for
meaning.

### Installation

- Give the shortest command that installs the project for the target audience.
- Name any prerequisites: runtime version, operating system, required service.
- Do not lead with clone/build/contributor instructions; link a development
  guide at the bottom instead.
- If multiple ecosystems or environments are supported, use short alternatives
  or point to detailed docs rather than stacking long instructions.

### Usage / Quick start

- Show the product in action with 1–3 minimal, real examples.
- Use fenced code blocks with a language tag and copy-pasteable commands.
- Show expected output, a screenshot, or an embedded example so readers know
  it worked.
- Do not document the whole API here. Link to reference docs for depth.

### Core capabilities (optional)

Use a compact list, table, or small feature tour when the Highlights and
Usage need more detail. Focus on user-facing outcomes. Keep the section short
enough to scan.

### Further reading / links

Link to documentation site, tutorials, API reference, changelog, examples,
and design discussions. Once a project has a documentation site, the README
becomes a pitch and link hub rather than a second manual.

### Feedback and contributing

Invite bug reports, feature requests, and discussions. Link to
`CONTRIBUTING.md`, a development guide, or the Discussions tab if present.
State how users can get help.

### Authors and license

Credit the author or organization with a link. State the license and link to
`LICENSE`.

## What to leave out

Unless the user explicitly asks for developer documentation, omit:

- local test, lint, and verification command lists;
- internal script cheat sheets meant for maintainers or AI agents;
- full directory trees;
- complete flag or API dumps;
- implementation details and architecture essays;
- long tables of contents for a short README.

Move those details into `docs/`, `CONTRIBUTING.md`, `AGENTS.md`, or the
relevant skill document, and link to them.

## Template

Use [`readme-template.md`](readme-template.md) as a starting point. Remove
sections that do not apply; never leave placeholder text in a finished README.
