# Source-Grounded README Audits

Use this protocol whenever a README mentions functions, classes, imports, CLI
commands, flags, config keys, environment variables, or examples that may have
drifted from the code.

## Drift protocol

1. **Extract documented symbols** — list every README import, public API name,
   command, flag, option, environment variable, and config key before editing.
2. **Find authoritative definitions** — check package manifests (`exports`,
   `bin`, entry points), public export files (`__init__.py`, `index.ts`,
   `lib.rs`, `go.mod` module path), CLI parsers, config schemas, and type
   declarations.
3. **Confirm existence and signature** — search for definitions, not just
   string occurrences. Verify import paths, parameter names, required options,
   return or output shapes, and deprecation notes.
4. **Classify drift explicitly** — mark each mismatch as `renamed`, `removed`,
   `moved`, `changed signature`, `undocumented`, or `ambiguous`. Include source
   file evidence such as `src/package/__init__.py` or `package.json#bin`.
5. **Rewrite from source, not guesses** — replace stale examples with the
   current exported API. Mention an old name only as a migration note; never
   present it as current unless source proves compatibility.
6. **Handle uncertainty honestly** — if source does not reveal the replacement,
   say so and ask the user or leave a maintainer note. Do not hallucinate a
   wrapper, alias, benchmark, compatibility claim, or implementation.
7. **Verify the corrected snippet** — run the documented command or example
   when feasible. If not, state exactly what was not run and why.

## Source checklist

For a typical project, check these places:

- `pyproject.toml`, `setup.cfg`, `package.json`, `Cargo.toml`, `go.mod`,
  `Makefile`, `justfile`, `mise.toml` for names, versions, scripts, and entry
  points;
- `src/<package>/__init__.py`, public modules, CLI modules, and type stubs for
  exports and signatures;
- argument parsers / command definitions for commands, options, defaults, and
  required flags;
- config schemas, environment variable reads, and settings modules for config
  keys;
- tests and examples for working usage patterns;
- `docs/` for deeper explanations that the README should link to instead of
  duplicating.

## Reporting format

When reporting an audit, include a compact **Source checked** table for each
drift finding:

| README says | Current source | Evidence | Corrected snippet |
| ----------- | -------------- | -------- | ----------------- |
| `pkg.old_name()` | `pkg.new_name()` | `src/pkg/__init__.py:12` | ``from pkg import new_name; new_name()`` |

Also list which examples or commands you actually executed, and which could
not be verified.

## Fact-finding before writing a new README

Build a facts list before drafting:

- package/project name and canonical description;
- entry points, exported functions/classes, CLI commands and flags;
- config keys and required runtime versions;
- supported platforms and installation channels;
- license, author/organization links, and contributing/feedback channels;
- real screenshots, outputs, or examples available in the repository.

Do not document anything that is not in that list unless you verify it.
