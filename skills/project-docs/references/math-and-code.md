# Math, Code Blocks & Dynamic Content

This guide outlines standards for rendering mathematical formulas, syntax-highlighted code blocks, reusable snippets, and executable documentation.

## 1. Mathematical Formulas (Arithmatex / MathJax)

To ensure robust cross-platform rendering in MkDocs Material, follow these strict delimiters:

### Inline Math: `$...$`

Enclose inline variables, parameters, and short formulas with single dollar signs:

```markdown
The envelope filter has time constant $T = 0.03\ \mathrm{s}$ and hangover time $H = 0.20\ \mathrm{s}$.
The calculated margin $M$ must satisfy $L_j - 20\log_{10}(c_j) \geq 15.9\ \mathrm{dB}$.
```

### Display / Block Math: ` ```math ` Fences

**Rule**: Always use ` ```math ` fenced code blocks for standalone equations. Do **not** use `$$...$$` blocks.

*Why?* The `$$` delimiter is brittle inside Markdown list items, callouts, and tables because parsers fail to distinguish multi-line math from paragraph blocks when blank lines are omitted. The ` ```math ` fence is robust across all Markdown ASTs.

````markdown
```math
p[n] = g \cdot p[n-1] + (1 - g) \cdot |x[n]|, \qquad q[n] = g \cdot q[n-1] + (1 - g) \cdot p[n]
```
````

## 2. Reusable Snippets (`pymdownx.snippets`)

Never duplicate root project documents (README, LICENSE, CONTRIBUTING) into documentation files. Use the snippet include notation:

```markdown
<!-- docs/index.md -->
---
title: Overview
---

--8<-- "README.md"
```

Paths resolve relative to the repository root directory.

## 3. Dynamic Executable Blocks (`markdown-exec`)

For documentation that derives its content directly from Python runtime queries, system introspection, or dependency trees, use `markdown-exec`:

````markdown
```python exec="yes"
import importlib.metadata

deps = importlib.metadata.requires("copier-uv-plus") or []
print("| Dependency | Requirement |")
print("| ---------- | ----------- |")
for dep in sorted(deps):
    name, _, req = dep.partition(" ")
    print(f"| `{name}` | {req or 'any'} |")
```
````

The code runs during `mkdocs build`, embedding the live stdout output directly into the generated static HTML.

## 4. Code Blocks & Annotations

Always specify the language identifier for syntax highlighting and use callout annotations (`(1)!`) for code explanations rather than paragraphs beneath the block:

````markdown
```python
from p56_asl import LevelMeter

meter = LevelMeter(sample_rate=16000)  # (1)!
result = meter.process(audio_samples)  # (2)!
print(f"Active Level: {result.active_level_dbov:.2f} dBov")
```

1. Initialize meter configured for standard 16 kHz telephony sampling.
2. Feed float32 numpy array normalized to [-1.0, 1.0].
````
