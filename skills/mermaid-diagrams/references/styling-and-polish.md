# Styling, Polish & Anti-Patterns

This guide covers advanced visual tuning: custom classes, edge highlighting, layout spacing, accessibility, and common rendering traps.

---

## 1. Custom Node Classes (`classDef`)

Define reusable classes to highlight states (success, warning, error, critical path):

````markdown
```mermaid
flowchart LR
    A["Request Ingest"]:::normal --> B{"Payload Valid?"}:::decision
    B -->|Yes| C["Persist Transaction"]:::success
    B -->|No| D["Drop to Dead-Letter"]:::error

    classDef normal fill:#24283b,stroke:#7aa2f7,stroke-width:1px,color:#c0caf5;
    classDef decision fill:#414868,stroke:#bb9af7,stroke-width:2px,color:#ffffff;
    classDef success fill:#1b3b36,stroke:#73daca,stroke-width:2px,color:#73daca;
    classDef error fill:#3b1b22,stroke:#f7768e,stroke-width:2px,color:#f7768e;
```
````

---

## 2. Targeted Edge Styling (`linkStyle`)

Use `linkStyle` to highlight specific paths or mark error fallbacks by the edge's zero-based declaration order:

````markdown
```mermaid
flowchart LR
    A["Client"] --> B["Primary Router"]  %% link 0
    B --> C["Core Engine"]                %% link 1
    B -.-> D["Fallback Engine"]           %% link 2

    linkStyle 1 stroke:#73daca,stroke-width:3px;
    linkStyle 2 stroke:#f7768e,stroke-width:2px,stroke-dasharray: 4 4;
```
````

---

## 3. Formatting Rules & Syntax Guards

### Edge Label Syntax & Length

**Rule**: Always use the pipe delimiter `-->|label|` or explicit quote strings `-- "label" -->`. Keep labels concise.

- ✓ `A -->|HTTP 200| B`
- ✓ `A -- "HTTP 200" --> B`
- ✗ `A -- HTTP 200 --> B` (Can cause parsing failure in strict renderers)
- ✗ `A -->|"no — run all stages with extended validation"| B` (Forces massive horizontal node gaps and unreadable 9:1 aspect ratios)
- ✓ Short decision keywords on edges: `A -->|miss| B`, `A -->|hit| C`. Place descriptive detail in node labels with `<br/>` or in accompanying prose.

### Label Quoting

**Rule**: Wrap all node labels containing special characters (`/`, `\`, `(`, `)`, `[`, `]`, `|`, `<`, `>`) in double quotes:

- ✓ `A["Config (/etc/app/config.toml)"]`
- ✓ `B["Queue <EventMessage>"]`
- ✗ `A[Config (/etc/app/config.toml)]` (Unescaped parens break bracket parsing)

### Multi-Line Labels

Use HTML `<br/>` tags inside quoted node labels for readable multi-line descriptions:

- ✓ `A["Ingest Service<br/>(Port 8080)"] --> B["Database<br/>(Primary Replica)"]`

---

## 4. Layout & Information Density Best Practices

1. **Limit Nodes per Diagram**: Keep each diagram under 15 nodes. If a system architecture is larger, create an overview container diagram and sub-diagrams for individual components.
2. **Align Layout Direction to Document Medium**:
   - Web / Desktop / Wide screens: prefer `LR` (left-to-right).
   - Mobile / PDF / Tall document pages: prefer `TD` or `TB` (top-down).
3. **Cluster Logically with Subgraphs**: Group components belonging to the same microservice, network boundary, or deployment tier.
4. **Do Not Rely on Color Alone**: Combine color cues with explicit edge labels or distinct node shapes (e.g. `{}` for decisions, `([])` for endpoints) for accessibility.

---

## 5. Common Anti-Patterns to Avoid

| Anti-Pattern | Why It Fails | What to Do Instead |
| ------------ | ------------ | ------------------ |
| **Giant Monolith Diagram** (30+ nodes) | Unreadable, shrinks text to illegible sizes | Split into high-level C4 context + detailed component views |
| **Single-Letter Node IDs** (`A`, `B`, `C`) | Hard to debug and maintain | Use semantic IDs: `AuthService`, `QueueDB`, `APIGateway` |
| **Unquoted Filepaths/URLs in Labels** | Brackets and slashes collide with Mermaid tokens | Always enclose label text in double quotes `["..."]` |
| **Space-Dash Edge Notation** (`-- text -->`) | Inconsistent parser support across Markdown tools | Use pipe syntax `-->|text|` |
| **Overly Long Edge Labels** (`-->|"very long description text"|`) | Forces wide horizontal node gaps, creates extremely flat (~9:1) unreadable aspect ratios | Keep edge labels to short keywords (`-->|hit|`, `-->|miss|`); put details in node text or prose |
| **In-Diagram `%%{init}%%` Directives in Docs Sites** | Breaks client-side `mermaid.run()` (aborting whole page of diagrams), overrides light/dark toggles | Use site-level `mermaid.initialize` configuration + semantic `classDef` classes |
| **Low-Contrast Theme Colors** | Violates WCAG accessibility | Ensure text-to-background contrast ratio $\geq 4.5:1$ |
