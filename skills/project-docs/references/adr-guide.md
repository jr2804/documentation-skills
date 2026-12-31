# Architecture Decision Records (ADRs)

Architecture Decision Records capture significant architectural choices, context, trade-offs, and consequences in durable Markdown format directly in the repository.

## 1. Why ADRs?

- **The Repo Remembers**: Code explains *what* exists; ADRs explain *why* alternatives were rejected and *when* decisions occurred.
- **Context Preservation**: Prevents relitigating settled architectural choices when team members or AI agents revisit the codebase months later.
- **Lightweight & Versioned**: Plain Markdown documents stored in `docs/architecture/decisions/` that travel with `git clone`.

## 2. Directory Structure & Naming

Store records in a dedicated directory with zero-padded numbering:

```text
docs/architecture/decisions/
├── 0001-init.md
├── 0002-use-uv-package-manager.md
├── 0003-mkdocs-material-documentation.md
└── 0004-blockwise-streaming-processing.md
```

## 3. Standard ADR Template

Use Michael Nygard's lightweight structure:

```markdown
# 0004 — Blockwise Streaming Audio Processing

**Date**: 2026-08-15
**Status**: Accepted

## Context

The ITU-T P.56 reference software operates strictly as a sample-serial batch processor on entire WAV files in memory. Measuring multi-hour recordings or real-time audio streams requires bounded memory usage and incremental chunk delivery.

## Decision

We implement a blockwise streaming interface `process_block(&mut self, samples: &[f32])` where:

1. Envelope smoothing filters, histogram counters, and energy accumulators maintain state across successive block calls.
2. The user-provided `block_size` acts as a memory ceiling, not an algorithmic parameter.
3. Feeding a single large array or multiple smaller chunks yields bit-identical output.

## Consequences

### Positive
- Bounded memory footprint regardless of audio duration.
- Enables integration into real-time pipelines and live meters.

### Negative / Trade-offs
- Internal state must be tracked explicitly in a state struct rather than local function variables.
- Conformance tests must verify chunking-invariance against sample-serial reference outputs.
```

## 4. ADR Lifecycle States

- **Proposed**: Under review / team discussion.
- **Accepted**: Approved and active design choice.
- **Superceded**: Replaced by a newer decision (link to the new ADR: `Superceded by [0012](0012-new-approach.md)`).
- **Rejected**: Discussed and deliberately avoided.
