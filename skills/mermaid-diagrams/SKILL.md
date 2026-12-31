---
name: mermaid-diagrams
description: "Create, style, theme, and render high-quality, professional Mermaid diagrams for technical documentation, architecture overviews, and workflows. Covers 12 diagram types (flowcharts, sequence, state, class, ERD, Gantt, mindmaps, git graphs, C4, XY charts, user journeys, timelines) with 15 built-in themes (Tokyo Night, Catppuccin, Nord, GitHub Dark/Light, Dracula, Solarized, Zinc), custom palette directives, and CLI export to SVG, PNG, or ASCII/Unicode. Use when authoring or polishing Mermaid code in Markdown, generating system architecture diagrams, or rendering diagram assets."
metadata:
  origin: in-project
---

# Mermaid Diagrams

Create clear, beautifully styled, and professional Mermaid diagrams for technical documentation, architecture specifications, and workflows.

## Acknowledgements & Upstream Origins

This skill aggregates best practices and tooling from:

- [`lukilabs/beautiful-mermaid`](https://github.com/lukilabs/beautiful-mermaid) — Zero-DOM TypeScript rendering engine and 15 curated visual themes
- [`imxv/Pretty-mermaid-skills`](https://github.com/imxv/Pretty-mermaid-skills) — CLI rendering scripts, batch processor, and format converters
- [`intellectronica/agent-skills`](https://github.com/intellectronica/agent-skills) — Edge label formatting guards and theme selection heuristics
- [`nickcrew/claude-cortex`](https://github.com/nickcrew/claude-cortex) — Comprehensive diagram type syntax catalog and workflow patterns
- [`hoodini/ai-agents-skills`](https://github.com/hoodini/ai-agents-skills) — Multi-line `<br/>` label conventions and standard UI integration patterns

---

## Quick Reference to Resources

| Guide / Resource | Purpose & Scope |
| ---------------- | --------------- |
| [`diagram-types.md`](references/diagram-types.md) | Syntax specifications, patterns, and code examples for all 12 Mermaid diagram types. |
| [`themes.md`](references/themes.md) | 15 built-in color themes (Tokyo Night, Dracula, Catppuccin, Nord, GitHub Dark/Light, Zinc, etc.) and palette tables. |
| [`styling-and-polish.md`](references/styling-and-polish.md) | `%%{init: ...}%%` directives, `classDef`, `linkStyle`, contrast rules, layout directions, and anti-patterns. |
| [`cli-rendering.md`](references/cli-rendering.md) | Rendering `.mmd` diagrams to SVG, PNG, and terminal ASCII/Unicode via bundled Node/Bun scripts. |
| [`scripts/render.mjs`](scripts/render.mjs) | Standalone rendering CLI for single diagrams (`--theme`, `--format svg|png|ascii`). |
| [`scripts/batch.mjs`](scripts/batch.mjs) | Parallel batch renderer for directories of `.mmd` files. |
| [`assets/examples/`](assets/examples/) | Ready-to-use template files for flowcharts, sequences, state machines, ERDs, classes, and XY charts. |

---

## Diagram Type Selection Guide

| Need to Visualize | Recommended Diagram Type | Starter Code |
| ----------------- | ------------------------ | ------------ |
| Decision pipelines, algorithms, process flows | **Flowchart** | `flowchart LR` or `flowchart TD` |
| API interactions, messaging, protocol handshakes | **Sequence Diagram** | `sequenceDiagram` |
| Lifecycle states, finite-state machines | **State Diagram** | `stateDiagram-v2` |
| Database schemas, relational models, cardinality | **Entity Relationship (ERD)** | `erDiagram` |
| Object-oriented class structures, interfaces | **Class Diagram** | `classDiagram` |
| Project schedules, milestones, dependencies | **Gantt Chart** | `gantt` |
| Quantitative trends, bar/line comparisons | **XY Chart** | `xychart-beta` |
| Branching models, release workflows | **Git Graph** | `gitGraph` |
| Hierarchical brainstorming, feature breakdown | **Mindmap** | `mindmap` |
| Historical chronology, product roadmap | **Timeline** | `timeline` |
| User experience steps, satisfaction rating | **User Journey** | `journey` |

Detailed examples and syntax patterns: [`references/diagram-types.md`](references/diagram-types.md).

---

## Workflow: Authoring & Polishing Diagrams

### 1. Identify the Scope & Audience

- **Target story**: Answer one specific architectural or procedural question per diagram.
- **Node limit**: Keep diagrams under 15 nodes. If a system exceeds 15 nodes, split into high-level subsystem views.
- **Direction**: Use `LR` (left-to-right) for wide screen/desktop layouts; use `TD`/`TB` (top-down) for narrow documents or vertical reading.

### 2. Draft the Structure (Syntax Rules)

- **Edge label safety**: Always use pipe syntax `-->|label| Target` (or `-- "label" -->`). Avoid space-dash notation (`-- label -->`) which can cause incomplete renders in older parsers.
- **Edge label sizing & aspect ratios**: Keep edge labels short — decision keywords only (`-->|hit|`, `-->|miss|`, `-->|prepared batch|`). Long edge labels like `-->|"no — run all stages"|` force wide horizontal gaps between nodes, leading to excessively wide/flat aspect ratios (e.g. ~9:1 envelope for a 5-stage chain). Put descriptive detail in the node labels (which support `<br/>` multi-line formatting) or in the surrounding prose; keep the edge label strictly identifying the branch.
- **Special characters in labels**: Always wrap node text containing parentheses, slashes, or brackets in double quotes: `A["Load Config (/etc/app)"]`.
- **Meaningful node IDs**: Use semantic IDs (`AuthService`, `PostgresDB`) rather than single-letter placeholders (`A`, `B`).

### 3. Apply Styling & Theming

- **For embedded Markdown in documentation sites (MkDocs Material, Zensical, VitePress, Docusaurus)**:
  - **Prefer site-level theming + `classDef`**: Modern docs sites with light/dark palettes configure Mermaid themes at the site level via `mermaid.initialize({ ... })`. Avoid embedding hardcoded `%%{init: ...}%%` directives into markdown diagrams for docs sites — a hardcoded palette overrides user color preferences and causes contrast breakage across dark/light mode toggles.
  - **Avoid browser-embedding breakage**: In `mermaid.run()`-based doc sites, any invalid or incompatible in-diagram `%%{init}%%` directive causes the browser renderer to abort immediately on that diagram. Crucially, **one failed diagram aborts processing of all subsequent Mermaid diagrams on the entire page**, leaving them displayed as raw source text.
  - Use `classDef` / `:::className` for semantic node coloring (success, warning, error, critical path); this works cleanly across both light and dark site themes without directive conflicts.

- **For standalone diagrams / CLI rendering (`render.mjs`)**:
  - Apply `%%{init: ...}%%` directives or pass `--theme <name>` to the CLI when generating static SVGs, PNGs, or standalone asset files:

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#4A90D9', 'primaryTextColor': '#fff', 'primaryBorderColor': '#2C6FAC', 'lineColor': '#666'}}}%%
flowchart LR
    Client["Client Request"] --> Gateway["API Gateway"]
    Gateway --> Service["Auth Service"]
```

See [`references/themes.md`](references/themes.md) and [`references/styling-and-polish.md`](references/styling-and-polish.md) for full palette definitions and styling techniques.

### 4. Render to Asset Files (Optional)

When vector SVGs or raster PNGs are required for slides, print docs, or static site assets:

```bash
# Render SVG with Tokyo Night theme
bun run skills/mermaid-diagrams/scripts/render.mjs --input diagram.mmd --output diagram.svg --theme tokyo-night

# Render ASCII art for terminal output / logs
bun run skills/mermaid-diagrams/scripts/render.mjs --input diagram.mmd --output diagram.txt --format ascii
```

See [`references/cli-rendering.md`](references/cli-rendering.md) for full CLI flags and batch commands.
