# Mermaid Themes & Visual Palettes

This reference catalogs the 15 built-in themes provided by `beautiful-mermaid` and gives practical guidance for matching documentation surfaces.

---

## 1. Quick Selection Matrix

| Theme Name | Mode | Background (`bg`) | Primary Foreground (`fg`) | Accent / Highlight | Best Used For |
| ---------- | ---- | ----------------- | -------------------------- | ------------------ | ------------- |
| `zinc-light` | Light | `#FFFFFF` | `#27272A` | `#18181B` | Formal docs, academic papers, print & PDF output |
| `zinc-dark` | Dark | `#18181B` | `#FAFAFA` | `#A1A1AA` | Minimalist dark documentation, modern developer sites |
| `github-light` | Light | `#FFFFFF` | `#1F2328` | `#0969DA` | Standard GitHub Markdown, light-mode documentation |
| `github-dark` | Dark | `#0D1117` | `#E6EDF3` | `#2F81F7` | Dark-mode GitHub repos, terminal documentation |
| `tokyo-night` | Dark | `#1A1B26` | `#A9B1D6` | `#7AA2F7` | Rich modern developer docs, VS Code theme aesthetic |
| `tokyo-night-storm` | Dark | `#24283B` | `#C0CAF5` | `#BB9AF7` | Higher-contrast dark theme with violet accents |
| `tokyo-night-light` | Light | `#D5D6DB` | `#343B58` | `#3D59A1` | Soft, glare-free light theme |
| `catppuccin-latte` | Light | `#EFF1F5` | `#4C4F69` | `#8839EF` | Warm, pastel light aesthetic |
| `catppuccin-mocha` | Dark | `#1E1E2E` | `#CDD6F4` | `#CBA6F7` | Warm, pastel dark aesthetic |
| `nord` | Dark | `#2E3440` | `#D8DEE9` | `#88C0D0` | Arctic blue, calm and muted dark aesthetic |
| `nord-light` | Light | `#ECEFF4` | `#2E3440` | `#5E81AC` | Soft, frost-blue light aesthetic |
| `dracula` | Dark | `#282A36` | `#F8F8F2` | `#BD93F9` | High-contrast vibrant purple dark mode |
| `solarized-light` | Light | `#FDF6E3` | `#657B83` | `#268BD2` | Classic low-contrast cream/amber aesthetic |
| `solarized-dark` | Dark | `#002B36` | `#839496` | `#268BD2` | Classic low-contrast cyan/teal dark aesthetic |
| `one-dark` | Dark | `#282C34` | `#ABB2BF` | `#61AFEF` | Atom / One Dark IDE aesthetic |

---

## 2. In-Diagram Theme Directives (`%%{init}%%`) vs Site-Level Theming

> ⚠️ **Caution for Documentation Sites (MkDocs Material, Zensical, etc.)**:
> In-diagram `%%{init: ...}%%` directives are designed for standalone assets or single-theme Markdown views. On sites with dynamic light/dark mode toggles, in-diagram init directives override site palettes and can cause `mermaid.run()` to abort execution — which **fails all subsequent diagrams on the entire page**.
>
> For documentation sites, prefer **site-level initialization** in your theme configuration + semantic node classes via `classDef`. Reserve in-diagram directives for standalone exported graphics or GitHub READMEs with a single fixed target theme.

When embedding Mermaid diagrams directly into standalone Markdown documents or CLI pipelines:

### Dark Theme Preset (Tokyo Night / GitHub Dark Style)

````markdown
```mermaid
%%{init: {
  'theme': 'base',
  'themeVariables': {
    'background': '#1a1b26',
    'primaryColor': '#24283b',
    'primaryTextColor': '#c0caf5',
    'primaryBorderColor': '#7aa2f7',
    'lineColor': '#7aa2f7',
    'secondaryColor': '#bb9af7',
    'tertiaryColor': '#414868',
    'fontSize': '14px',
    'fontFamily': 'Inter, system-ui, sans-serif'
  }
}}%%
flowchart LR
    A["Frontend Client"] --> B["API Gateway"]
    B --> C["Core Service"]
```
````

### Light Theme Preset (GitHub Light / Zinc Style)

````markdown
```mermaid
%%{init: {
  'theme': 'base',
  'themeVariables': {
    'background': '#ffffff',
    'primaryColor': '#f6f8fa',
    'primaryTextColor': '#1f2328',
    'primaryBorderColor': '#0969da',
    'lineColor': '#0969da',
    'secondaryColor': '#ddf4ff',
    'tertiaryColor': '#eaeef2',
    'fontSize': '14px',
    'fontFamily': 'Inter, system-ui, sans-serif'
  }
}}%%
flowchart LR
    A["Frontend Client"] --> B["API Gateway"]
    B --> C["Core Service"]
```
````

---

## 3. Custom Color Role Mapping

When rendering via the CLI (`render.mjs`) or defining custom palettes, colors map to diagram elements according to these roles:

| Color Role | Element Mapped | Default Derivation |
| ---------- | -------------- | ------------------ |
| `bg` | Canvas / SVG background | Required base |
| `fg` | Main text & node labels | Required base |
| `surface` | Node interior fill | Derived from `bg` with contrast offset |
| `border` | Node outline stroke | Derived from `fg` with opacity |
| `line` | Arrow connectors & lines | Derived from `fg` or `accent` |
| `accent` | Highlighted nodes, key decisions | Theme accent color |
| `muted` | Secondary labels & notes | Dimmed `fg` |
