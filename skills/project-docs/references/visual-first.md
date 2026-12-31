# Visual-First Documentation & Diagramming

Dense visual artifacts communicate architectural and procedural state far faster and more reliably than verbose prose. This guide covers Mermaid diagrams, script-generated vector SVGs, and dense structured tables.

## 1. Core Visual Principle

> **If a concept describes a flow, state machine, lifecycle, data relationship, or quantitative curve — draw it first. Keep prose to minimal surrounding context.**

## 2. Mermaid Diagram Patterns

Mermaid diagrams render natively in MkDocs Material and Zensical via `pymdownx.superfences`.

### Flowcharts & Process Pipelines

Use for data flow, step-by-step algorithms, and decision pipelines:

````markdown
```mermaid
graph TD
    A[Raw Audio Input] --> B[Process 1: Rectification & Squaring]
    B --> C[Process 2: Cascaded 1st-Order Lowpass Filter]
    C --> D[Process 3: Threshold Histogram & Hangover]
    D --> E{Margin Criterion Met?}
    E -->|Yes| F[Active Speech Level L]
    E -->|No| G[Report Silence -100 dB]
```
````

### Sequence Diagrams

Use for API handshakes, multi-actor coordination, and async message passing:

````markdown
```mermaid
sequenceDiagram
    autonumber
    actor Client
    participant API as API Gateway
    participant Auth as Auth Service
    participant DB as Postgres DB

    Client->>API: POST /login (credentials)
    API->>Auth: Validate Credentials
    Auth->>DB: Query Tenant Roles
    DB-->>Auth: Return Roles & Claims
    Auth-->>API: Issue JWT Token
    API-->>Client: 200 OK (access_token)
```
````

### State Diagrams

Use for connection lifecycles, order processing, and worker state transitions:

````markdown
```mermaid
stateDiagram-v2
    [*] --> Disconnected
    Disconnected --> Connecting : connect()
    Connecting --> Connected : Handshake OK
    Connecting --> Failed : Timeout / Error
    Connected --> Processing : send(msg)
    Processing --> Connected : ack
    Connected --> Disconnected : close()
    Failed --> [*]
```
````

### Entity Relationship Diagrams (ERD)

Use for data models, schema relationships, and database structures:

````markdown
```mermaid
erDiagram
    PROJECT ||--o{ DOCUMENT : contains
    DOCUMENT ||--o{ SECTION : divided_into
    SECTION ||--o{ FIGURE : illustrates
    DOCUMENT {
        string slug PK
        string title
        datetime updated_at
    }
    SECTION {
        int id PK
        string heading
        int level
    }
```
````

## 3. Reproducible Script-Generated Figures (`scripts/gen_*.py`)

For complex quantitative plots (corridor boundaries, frequency responses, benchmark charts, heatmaps), commit the rendered vector SVG next to the Markdown document and keep the generator in `scripts/`.

### Pattern

1. Write a script `scripts/gen_<name>.py` using `matplotlib` / `seaborn`.
2. Output a deterministic, styled SVG directly into the relevant `docs/` subdirectory.
3. Embed in Markdown via a clean relative link: `![Figure Caption](<name>.svg)`.

### Generator Template

```python
# /// script
# requires-python = ">=3.11"
# dependencies = [
#     "matplotlib>=3.8",
#     "numpy>=1.26",
# ]
# ///

from pathlib import Path
import matplotlib.pyplot as plt
import numpy as np

# Set consistent typography and styling
plt.style.use("seaborn-v0_8-whitegrid" if "seaborn-v0_8-whitegrid" in plt.style.available else "default")
fig, ax = plt.subplots(figsize=(8, 4.5), dpi=150)

# Generate domain data
freqs = np.logspace(1, 5, 500)
response = -20 * np.log10(1 + (freqs / 1000.0) ** 2)

ax.semilogx(freqs, response, label="Filter Magnitude", color="#0969da", lw=2)
ax.set_xlabel("Frequency (Hz)")
ax.set_ylabel("Gain (dB)")
ax.set_title("Filter Response Curve")
ax.legend(loc="best")
fig.tight_layout()

# Save vector SVG directly to docs reference directory
out_path = Path(__file__).resolve().parent.parent / "docs" / "reference" / "filter-response.svg"
out_path.parent.mkdir(parents=True, exist_ok=True)
fig.savefig(out_path, format="svg", transparent=True)
print(f"Rendered: {out_path}")
```

## 4. Dense Structured Tables

Convert parameter lists, CLI flags, numeric constants, error codes, and comparison matrices into Markdown tables:

| Parameter | Type | Default | Description |
| --------- | ---- | ------- | ----------- |
| `block_size` | `int` | `1024` | Upper bound chunk size for blockwise streaming processing |
| `margin_db` | `float` | `15.9` | Activity factor margin $M$ per ITU-T P.56 |
| `time_constant` | `float` | `0.03` | Smoothing time constant $T$ (seconds) for envelope lowpass |
| `hangover` | `float` | `0.20` | Hangover duration $H$ (seconds) to bridge intra-speech pauses |
