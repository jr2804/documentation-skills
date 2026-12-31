# Documentation Style, Density & Scannability

This guide establishes concise writing rules, content tab patterns, admonition callouts, and information-density practices.

## 1. Principles of Scannability & Conciseness

1. **Rule of 3–4 Sentences**: A paragraph should never exceed 3 to 4 sentences. Break longer thoughts into bullet points, tables, or sub-headings.
2. **Lead with the Takeaway**: Place the conclusion, default value, or recommended command in the very first sentence.
3. **Cut Fluff & Meta-Text**: Avoid introductory filler like *"In this section we will explore how to..."* or *"It is important to remember that..."*. State the directive directly.
4. **Use Content Tabs for Alternatives**: Never stack long installation variants (pip, uv, conda, brew) in serial paragraphs. Use tabbed containers.

## 2. Content Tabs (`pymdownx.tabbed`)

Group tool-specific commands or language-specific examples with linked tabs:

````markdown
=== "uv (Recommended)"

    ```bash
    uv add p56-asl
    ```

=== "uvx (one-off)"

    ```bash
    uvx --from p56-asl asl
    ```

=== "conda"

    ```bash
    conda install -c conda-forge p56-asl
    ```
````

## 3. Admonitions & Callouts

Use admonitions sparingly for genuine sidebars, security notes, or breaking warnings:

| Type | Syntax | Best Used For |
| ---- | ------ | ------------- |
| `note` | `!!! note` | Neutral context or helpful clarification |
| `tip` | `!!! tip` | Performance recommendations or shortcuts |
| `warning` | `!!! warning` | Deprecations, potential pitfalls, or breaking changes |
| `danger` | `!!! danger` | Destructive operations, data loss risks |

Example:

```markdown
!!! warning "Strict Floating-Point Bound"
    Input audio must be converted to `float32` or `float64` before calling `meter.process()`. Integer arrays (`int16`, `int32`) will raise a `TypeError` at runtime.
```

## 4. Heading Hierarchy & ATX Formatting

- Use ATX-style headings (`#`, `##`, `###`).
- Maintain strict single-level increments (`#` → `##` → `###`).
- Do not nest beyond `###` (3 levels). Deeper nesting indicates the topic should be split into a dedicated page.
- Keep headings concise, noun-driven, and devoid of punctuation:
  - ✓ `## Configuration Options`
  - ✗ `## How Should You Configure Your Options?`

## 5. Eliminating Prose Slop & AI Tells

For detailed phrase lists, structural anti-patterns, and transformation examples, see [`stop-slop.md`](stop-slop.md).

Key rules:

- **No throat-clearing**: Delete openers like *"Here's why [X] matters:"*, *"It turns out that"*, *"Let me be clear:"*.
- **No binary contrast scaffolding**: Avoid *"Not because X, but because Y"* or *"[X] isn't the problem, [Y] is"*. State the direct fact.
- **No adverbs / softeners**: Cut *really, simply, actually, fundamentally, crucially, basically*.
- **Active voice & concrete agency**: Name the specific tool, module, or user performing the action rather than disembodied statements (*"The config is loaded"* → *"The CLI loads the config"*).
