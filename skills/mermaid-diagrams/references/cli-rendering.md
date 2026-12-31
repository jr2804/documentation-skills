# CLI Diagram Rendering (SVG, PNG, ASCII)

This guide covers local rendering of Mermaid `.mmd` files to SVG, PNG, and terminal-friendly ASCII/Unicode text using the bundled Node/Bun scripts powered by `beautiful-mermaid`.

---

## 1. Prerequisites

The bundled scripts run with Node.js (`>=16`) or Bun. Dependencies (`beautiful-mermaid`, `@resvg/resvg-js`) install automatically on first invocation if not present.

---

## 2. Single Diagram Rendering (`render.mjs`)

### Render Vector SVG

```bash
# Render to SVG using Tokyo Night theme
bun run skills/mermaid-diagrams/scripts/render.mjs \
  --input diagram.mmd \
  --output docs/assets/diagram.svg \
  --theme tokyo-night

# Render with transparent background
bun run skills/mermaid-diagrams/scripts/render.mjs \
  --input diagram.mmd \
  --output docs/assets/diagram.svg \
  --theme github-dark \
  --transparent
```

### Render High-Resolution Raster PNG

```bash
# Render 2400px wide PNG for presentations / chats
bun run skills/mermaid-diagrams/scripts/render.mjs \
  --input diagram.mmd \
  --output assets/diagram.png \
  --format png \
  --width 2400 \
  --theme catppuccin-mocha
```

### Render Terminal ASCII / Unicode Art

```bash
# Render modern Unicode box-drawing art
bun run skills/mermaid-diagrams/scripts/render.mjs \
  --input diagram.mmd \
  --output diagram.txt \
  --format ascii

# Render strict 7-bit ASCII (for logs and legacy terminals)
bun run skills/mermaid-diagrams/scripts/render.mjs \
  --input diagram.mmd \
  --format ascii \
  --use-ascii
```

---

## 3. Batch Directory Rendering (`batch.mjs`)

Convert an entire directory of `.mmd` diagrams in parallel:

```bash
bun run skills/mermaid-diagrams/scripts/batch.mjs \
  --input-dir ./docs/diagrams \
  --output-dir ./docs/assets/rendered \
  --format svg \
  --theme github-light \
  --workers 4
```

---

## 4. CLI Options Reference

| Option | Default | Purpose |
| ------ | ------- | ------- |
| `--input, -i` | stdin | Input `.mmd` file path |
| `--output, -o` | stdout / `<input>.<ext>` | Output file path |
| `--format, -f` | `svg` | Target format: `svg`, `png`, or `ascii` |
| `--theme, -t` | `zinc-light` | Theme name (see [`themes.md`](themes.md)) |
| `--embed, -e` | `false` | Strip in-diagram `%%{init}%%` directives to simulate docs site embedding |
| `--width, -w` | `1200` | Output width in pixels (PNG format only) |
| `--transparent` | `false` | Enable transparent canvas background |
| `--use-ascii` | `false` | Use plain 7-bit ASCII instead of Unicode boxes |
| `--font` | `Inter` | SVG font family |
| `--padding` | `40` | Canvas padding in pixels |
| `--node-spacing` | `24` | Horizontal space between sibling nodes |
| `--layer-spacing` | `40` | Vertical space between layers |
