# README Anti-Patterns

## Content and structure

- **Wall of text** — unbroken paragraphs with no headings, lists, or examples.
  Readers skim; structure the page for scanning.
- **Boilerplate generator output** — generic mission statements, empty
  "Features" headings, or placeholder text left in the final README.
- **Sparse redirect** — only a link to API docs with no overview, install, or
  example. Tell readers what the project is and how to start.
- **Whole manual in the README** — every API method, flag, or internal module
  duplicated from `docs/`. Keep the README an elevator pitch plus quick-start.
- **Wrong audience** — leading with contributor build steps when end users
  need an install command. Put development details at the bottom or in a
  separate guide.
- **Stale facts** — old package names, removed CLI flags, outdated Python
  versions, or imports that no longer exist. A README that lies is worse than
  no README.
- **Unverifiable claims** — invented benchmarks, unsupported compatibility
  claims, fake testimonials, or vague "blazing fast" language without proof.
- **Scope creep** — hiding what the project does not support. Honest limits
  build trust.
- **Orphan sections** — decorative sections that serve no reader's question.
  Delete them.

## Copy and tone

- **Throat-clearing** — "In this README, we will explore…", "It is important
  to remember that…", "Let me be clear:". Delete the runway and state the
  point.
- **Binary contrast scaffolding** — "Not just X, but Y", "This isn't about A;
  it's about B". State the direct fact.
- **Hollow intensifiers and adverbs** — really, simply, actually, fundamentally,
  crucially, basically, seamlessly, effortlessly, powerfully.
- **Business jargon** — leverage, unlock, empower, supercharge, game-changer,
  cutting-edge, best-in-class.
- **False agency** — "The config is loaded" when the CLI loads it. Name the
  actor: "The CLI loads the config."
- **Rhetorical setups and dramatic fragmentation** — "Here's the thing.",
  "And that's not all.", one-sentence paragraphs used as suspense beats.
- **Emoji overload** — emoji can add warmth and break up headers, but a wall
  of emoji makes a serious project look like a toy.

## Visual and technical pitfalls

- **Template visuals** — the same gradient hero or yellow grid applied to
  every repository regardless of domain. Derive visuals from the project's
  identity and proof.
- **Decorative borders and nested cards** — heavy shadows, box-inside-box
  frames, and ornament that compete with content.
- **Unreadable assets** — dense SVG text that collapses on mobile, low
  contrast in light/dark mode, or text baked into images where it cannot be
  searched, translated, or updated.
- **Fragile GitHub features** — `<script>`, `foreignObject`, remote fonts,
  remote images inside SVG, essential hover states, or animation embedded
  inside SVG. GitHub does not play SVG animation; use a GIF plus static SVG
  fallback only when motion is approved.
- **Remote-hosted README images** — rely on local committed assets under
  `assets/readme/` so links do not rot.
- **Missing alt text** — especially on informative screenshots and diagrams.
- **Rasterizing the whole README** — keep commands, code, tables, links, and
  explanation in Markdown.
- **Publishing private material** — personal absolute paths, private project
  names, raw logs, transcripts, credentials, or unreleased benchmarks. Exclude
  them from README and assets, and report what was left out.
- **Unsolicited attribution or self-promotion** — do not add backlinks,
  promotional badges, or showcases unless the user explicitly asks.

## Review traps

- **Trusting the old README as source** — treat existing README examples as
  suspect until checked against current code and manifests.
- **Guessing a replacement API** — if source does not reveal the correct name,
  say so or ask; never invent a compatibility wrapper.
- **Silent editing in asset-only mode** — reading a README for context does
  not authorize rewriting it.
- **Auto-publishing** — do not commit, push, rename, or publish visuals without
  explicit permission.
