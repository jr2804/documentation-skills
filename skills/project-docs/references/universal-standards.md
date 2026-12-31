# Universal Documentation Standards

These standards apply across projects and documentation systems. They
complement the tool-specific guides in this skill.

## Documentation organization

Choose a layout that matches the project's size. For substantial projects, the
expanded Diátaxis layout in [`scaffolding.md`](scaffolding.md) is the default.
A smaller project can start with a flat `docs/` folder and split when headings
grow.

Typical content areas:

```text
docs/
├── index.md                 # Overview / landing page
├── getting-started/         # Installation and first-success tutorials
├── guides/                  # Task-oriented how-to guides
├── reference/               # API, CLI, configuration, constants
├── architecture/            # Concepts, system design, ADRs
└── development/             # Contributing, testing, credits, license
```

Keep every page discoverable from navigation (`mkdocs.yml` or
`zensical.toml`). A page that is not in navigation should either be linked
explicitly from another page or removed.

## Markdown standards

- Use ATX headings (`#`, `##`, `###`) and increment levels by one. Avoid
  heading levels deeper than `###`; split the page instead.
- Use fenced code blocks with a language tag on every block.
- Use hyphens for bullet lists and numbered lists for sequential steps.
- Use relative links for repository files and pages; use absolute URLs for
  external resources. Give links descriptive text rather than "click here".
- Prefer tables for parallel parameters, options, and constants; keep cells
  short.
- Wrap prose at a consistent width when the repository's formatter expects
  it; otherwise keep paragraphs short and scannable.
- Use one term per concept consistently across pages.

## Code documentation

Choose the convention native to the language: Google-style docstrings for
Python, JSDoc/TSDoc for JavaScript and TypeScript, Rustdoc for Rust, Go doc
comments for Go, and OpenAPI/Swagger for HTTP APIs.

A useful Python docstring documents:

- purpose of the class or function;
- arguments and their types, defaults, and meaning;
- return value and shape;
- exceptions raised for expected failure modes;
- a minimal example when the behavior is not obvious.

```python
def process_records(records, *, strict=False):
    """Normalize records for downstream analysis.

    Args:
        records: Iterable of raw record mappings to normalize.
        strict: Raise on malformed records instead of skipping them.

    Returns:
        A list of normalized record dictionaries.

    Raises:
        ValueError: A malformed record was found and ``strict`` is true.
    """
```

Document public APIs and user-facing behavior, not internal implementation
details that the code already expresses clearly.

## API reference pages

For each endpoint, command, or public symbol, state:

- name/path and method or signature;
- one-sentence purpose;
- parameters/options with type, required/optional status, default, and
  accepted values;
- return or response shape;
- one working example request or invocation and an example response;
- errors and side effects.

Keep examples runnable with modern tooling; for Python, use `uv run ...`
rather than bare `python ...`.

## Tutorial pages

A tutorial should get a newcomer to a visible result:

1. State prerequisites with exact versions or install commands.
2. Break the work into numbered steps.
3. Show the command or code and expected output at each step.
4. End with a working result and a short troubleshooting section for common
   failures.

## Best practices checklist

- **Consistency** — same structure, terminology, heading style, and code
  formatting across pages.
- **Accuracy** — update docs in the same change that alters behavior, flags,
  or defaults; verify commands against current source.
- **Accessibility** — descriptive link text, alt text for diagrams/images,
  readable contrast, no meaning conveyed by color alone.
- **Completeness** — every public API and user-facing feature has at least a
  reference entry and a path from the landing page.
- **Maintainability** — single source of truth via snippets, generated API
  references, or linked pages instead of duplicated prose.

Adapted from `documentation-standards` in `jr2804/prompts` (MIT).
