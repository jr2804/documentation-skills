# Mermaid Diagram Types Reference

Complete syntax, patterns, and code examples for all 12 major Mermaid diagram types.

---

## 1. Flowchart (`flowchart`)

Best for: Process pipelines, decision trees, system architectures.

### Syntax & Patterns

````markdown
```mermaid
flowchart LR
    A["Raw Data Input"] --> B{"Validation Check"}
    B -->|Valid| C["Process Record"]
    B -->|Invalid| D["Log Error to Dead-Letter Queue"]
    C --> E["Persist to Database"]
    D --> F["Notify Alert System"]
```
````

### Direction Options

| Direction | Orientation | Best Use Case |
| --------- | ----------- | ------------- |
| `LR` | Left to right | Wide layouts, pipeline flows, horizontal workflows |
| `TD` / `TB` | Top down | Vertical documents, deep hierarchies, step-by-step logic |
| `RL` | Right to left | Reverse dependency traces |
| `BT` | Bottom to top | Layered architectural stacks |

### Node Shapes

```mermaid
flowchart LR
    A["Rectangle (Default)"]
    B("Rounded Rectangle")
    C(["Stadium / Pill (Start/End)"])
    D[["Subroutine (Double Border)"]]
    E[("Database / Cylinder")]
    F{"Rhombus (Decision)"}
    G{{"Hexagon (Preparation)"}}
    H>"Asymmetric Flag"]
    I(("Circle"))
    J((("Double Circle")))
```

### Edge Styles & Connections

- Solid arrow: `A --> B`
- Solid line: `A --- B`
- Dashed arrow: `A -.-> B`
- Thick arrow: `A ==> B`
- Labeled edge: `A -->|Label| B` or `A -- "Label" --> B`
- Invisible spacer (layout tuning): `A ~~~ B`

### Subgraphs & Clusters

````markdown
```mermaid
flowchart TB
    subgraph Ingestion["Ingestion Layer"]
        A["API Gateway"] --> B["Message Queue"]
    end

    subgraph Processing["Processing Layer"]
        B --> C["Worker Pool"]
        C --> D[("Primary Database")]
    end
```
````

---

## 2. Sequence Diagram (`sequenceDiagram`)

Best for: API handshakes, authentication flows, multi-actor coordination over time.

### Syntax & Patterns

````markdown
```mermaid
sequenceDiagram
    autonumber
    actor User
    participant App as Web Frontend
    participant API as API Gateway
    participant DB as Postgres DB

    User->>App: Click "Checkout"
    App->>API: POST /orders {items, token}
    activate API
    API->>DB: BEGIN Transaction
    API->>DB: INSERT INTO orders ...
    DB-->>API: order_id: 1042
    API->>DB: COMMIT
    API-->>App: 201 Created {order_id}
    deactivate API
    App-->>User: Display Confirmation
```
````

### Message Types & Notation

| Syntax | Description |
| ------ | ----------- |
| `A->>B: msg` | Synchronous request (solid arrow with solid head) |
| `B-->>A: res` | Response / return message (dashed line with arrow) |
| `A-)B: msg` | Asynchronous fire-and-forget message |
| `A-x B: msg` | Lost or failed message |
| `activate A` / `deactivate A` | Explicit activation lifecycle boxes |
| `Note over A,B: text` | Callout note spanning participants |

### Control Logic: Loops, Alternatives, and Optionals

````markdown
```mermaid
sequenceDiagram
    alt Valid Token
        API-->>Client: 200 OK + Payload
    else Expired Token
        API-->>Client: 401 Unauthorized
        Client->>Auth: POST /refresh
        Auth-->>Client: New JWT
    end

    loop Every 30s
        Client->>Server: Heartbeat Ping
    end
```
````

---

## 3. State Diagram (`stateDiagram-v2`)

Best for: Connection lifecycles, order fulfillment, finite-state machines.

### Syntax & Patterns

````markdown
```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Connecting : connect()
    Connecting --> Connected : Handshake OK
    Connecting --> Failed : Timeout [retry < 3]
    Failed --> Connecting : retry
    Failed --> Disconnected : max retries exceeded

    state Connected {
        [*] --> Receiving
        Receiving --> Processing : packet arrived
        Processing --> Receiving : ack sent
    }

    Connected --> Disconnected : close()
    Disconnected --> [*]
```
````

---

## 4. Entity Relationship Diagram (`erDiagram`)

Best for: Relational schemas, entity models, database design.

### Syntax & Patterns

````markdown
```mermaid
erDiagram
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--|{ ORDER_ITEM : contains
    PRODUCT ||--o{ ORDER_ITEM : "ordered in"

    CUSTOMER {
        uuid id PK
        string email UK
        string name
        timestamp created_at
    }

    ORDER {
        uuid id PK
        uuid customer_id FK
        string status
        decimal total_amount
    }

    ORDER_ITEM {
        uuid id PK
        uuid order_id FK
        uuid product_id FK
        int quantity
        decimal unit_price
    }
```
````

### Cardinality Notation

| Notation | Left Side | Right Side |
| -------- | --------- | ---------- |
| `\|\|--\|\|` | Exactly one | Exactly one |
| `\|\|--o{` | Exactly one | Zero or more |
| `\|\|--\|{` | Exactly one | One or more |
| `o\|--o{` | Zero or one | Zero or more |

---

## 5. Class Diagram (`classDiagram`)

Best for: Object-oriented structures, interfaces, domain modeling.

### Syntax & Patterns

````markdown
```mermaid
classDiagram
    class LevelMeter {
        -float sample_rate
        -FilterState state
        +process_block(samples) LevelResult
        +reset() void
    }

    class AudioProcessor {
        <<interface>>
        +process_block(samples)* LevelResult
    }

    AudioProcessor <|.. LevelMeter : implements
```
````

---

## 6. XY Chart (`xychart-beta`)

Best for: Quantitative trends, benchmarks, response curves directly in Markdown.

### Syntax & Patterns

````markdown
```mermaid
xychart-beta
    title "Latency Benchmark by Batch Size (ms)"
    x-axis [16, 32, 64, 128, 256, 512, 1024]
    y-axis "Time (ms)" 0 --> 50
    bar [2.1, 3.4, 5.8, 10.2, 18.5, 32.1, 46.8]
    line [2.0, 3.1, 5.2, 9.8, 17.9, 31.0, 45.2]
```
````

---

## 7. Gantt Chart (`gantt`)

Best for: Project schedules, work streams, milestone dependencies.

### Syntax & Patterns

````markdown
```mermaid
gantt
    title Release 2.0 Roadmap
    dateFormat YYYY-MM-DD
    excludes weekends

    section Core Architecture
    Memory Engine Design    :a1, 2026-09-01, 10d
    Lock-Free Ring Buffer   :a2, after a1, 8d

    section Verification
    Concurrency Simulation  :v1, after a2, 5d
    MSRV & CI Matrix        :v2, after v1, 3d
    Milestone v2.0 Release  :milestone, after v2, 0d
```
````

---

## 8. Git Graph (`gitGraph`)

Best for: Branching models, release workflows, trunk-based delivery.

### Syntax & Patterns

````markdown
```mermaid
gitGraph
    commit id: "init"
    branch develop
    commit id: "feat-auth"
    branch feature/token-refresh
    commit id: "add-refresh"
    checkout develop
    merge feature/token-refresh
    checkout main
    merge develop tag: "v1.0.0"
```
````

---

## 9. Mindmap (`mindmap`)

Best for: System taxonomy, domain decomposition, capability breakdown.

### Syntax & Patterns

````markdown
```mermaid
mindmap
  root((Platform Architecture))
    Core Engine
      DSP Pipelines
      SIMD Vectorization
      Memory Buffers
    Transport
      HTTP / REST
      gRPC Streaming
      WebSocket
    Storage
      PostgreSQL
      Redis Cache
      S3 Object Store
```
````

---

## 10. Timeline (`timeline`)

Best for: Version histories, historical chronology, roadmap phases.

### Syntax & Patterns

````markdown
```mermaid
timeline
    title Platform Milestones
    2024 : Initial Release : Basic Audio Meter
    2025 : Distributed Engine : Multi-node Cluster : Cloud Storage
    2026 : Zero-Copy Runtime : WebAssembly Target : Real-time Analytics
```
````

---

## 11. User Journey (`journey`)

Best for: End-user experience paths, task friction analysis.

### Syntax & Patterns

````markdown
```mermaid
journey
    title First-Time Developer Onboarding
    section Setup
      Read Quickstart: 5: Developer
      Install via Mise: 5: Developer
      Configure .env: 3: Developer
    section First Run
      Execute Sample CLI: 5: Developer
      Inspect Output: 4: Developer
```
````

---

## 12. C4 Context & Architecture

Best for: High-level systems context and cloud component topology.

````markdown
```mermaid
C4Context
    title System Context for Payment Processing

    Person(customer, "Customer", "A user making an online purchase")
    System(gateway, "Payment Gateway", "Processes credit card and crypto transactions")
    System_Ext(bank, "Banking Network", "Handles settlement and fraud checks")

    Rel(customer, gateway, "Submits payment", "HTTPS")
    Rel(gateway, bank, "Settles transaction", "ISO 8583 / mTLS")
```
````
