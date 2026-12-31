# Eliminating AI Writing Patterns & Prose Slop

Integrated from [`hardikpandya/stop-slop`](https://github.com/hardikpandya/stop-slop).

Technical documentation must be clear, concise, and trustworthy. Eliminating predictable AI writing patterns, throat-clearing openers, false drama, and empty jargon keeps technical documentation dense, direct, and human.

## 1. Core Rules

1. **Cut throat-clearing openers**: Remove announcement phrases. State the content directly.
2. **Break formulaic structures**: Avoid binary contrasts ("Not X, but Y"), negative listings, and dramatic fragmentation.
3. **Use active voice**: Every sentence needs a subject doing something. Name the person or system component rather than using passive constructions.
4. **Be specific**: Avoid vague declaratives ("The implications are significant"). Name the exact consequence or parameter.
5. **Vary rhythm**: Mix sentence lengths. End paragraphs naturally without manufactured one-liner punchlines.
6. **Trust the reader**: State technical facts directly without softening, hedging, or rhetorical hand-holding.

## 2. Phrases & Patterns to Remove

### Throat-Clearing Openers

Delete these announcements and state the point immediately:

- "Here's the thing:"
- "Here's why [X] matters:"
- "It turns out that"
- "The uncomfortable truth is"
- "Let me be clear:"
- "It is important to remember that"
- "At its core,"
- "In today's fast-paced environment,"
- "When it comes to [X],"

### Adverbs & Empty Intensifiers

Cut all adverbs and empty hedging words:

- *Offenders*: really, just, literally, genuinely, honestly, simply, actually, deeply, truly, fundamentally, inherently, inevitably, interestingly, importantly, crucially.
- *Phrases*: "At the end of the day", "In a world where", "The reality is".

### Business Jargon & Buzzwords

| Avoid | Use Instead |
| ----- | ----------- |
| Navigate (challenges) | Handle, address |
| Unpack (analysis) | Explain, examine |
| Lean into | Accept, adopt |
| Landscape (context) | Environment, situation |
| Game-changer | Significant improvement |
| Double down | Commit, increase |
| Deep dive | Detailed analysis |
| Circle back | Return to, revisit |

### False Agency

Do not assign human actions to inanimate artifacts:

- ✗ *"The complaint becomes a fix."* → ✓ *"The maintainer fixed the bug."*
- ✗ *"The decision emerges."* → ✓ *"The team chose PostgreSQL."*
- ✗ *"The data tells us..."* → ✓ *"Measurements show..."*

## 3. Structural Anti-Patterns

### Binary Contrasts & Telegraphed Reversals

| Anti-Pattern | Problem | Direct Alternative |
| ------------ | ------- | ------------------ |
| "Not because X. Because Y." | Telegraphed reversal | State Y directly: "Because Y." |
| "[X] isn't the problem. [Y] is." | Formulaic reframe | State the problem: "The issue is Y." |
| "It feels like X. It's actually Y." | Setup/reveal cliché | "Y occurs under high load." |
| "stops being X and starts being Y" | False transformation | State the actual state or behavior |

### Negative Listing

Do not list what a feature is *not* before revealing what it *is*:

- ✗ *"Not a library... Not a framework... A complete runtime."*
- ✓ *"A standalone runtime for Python services."*

### Dramatic Fragmentation

Avoid one-word sentence fragments used for manufactured profundity:

- ✗ *"Speed. Quality. Cost. That's the tradeoff."*
- ✓ *"Pick two among speed, quality, and cost."*

## 4. Documentation Quality Scoring (1–10)

| Dimension | Review Question | Target |
| --------- | --------------- | ------ |
| **Directness** | Are sentences direct statements rather than announcements? | $\geq 8$ |
| **Density** | Is every word conveying concrete technical information? | $\geq 8$ |
| **Authenticity** | Does it read like an experienced engineer rather than an AI summary? | $\geq 8$ |
| **Specificity** | Are parameters, types, and numbers named rather than abstracted? | $\geq 9$ |

Score below 35/40 indicates the draft requires structural trimming.

## 5. Before & After Transformations

### Example 1: Throat-Clearing & Binary Contrast

**Before:**
> "Here's the thing: scaling web services is hard. Not because the database is slow. Because state synchronization across nodes creates race conditions. Let that sink in."

**After:**
> "Scaling web services requires careful state synchronization across nodes to prevent race conditions."

### Example 2: Jargon & Filler Stack

**Before:**
> "In today's cloud landscape, we need to lean into observability and unpack our bottlenecks. This is a game-changer because your latency actually matters."

**After:**
> "Add distributed tracing to identify latency bottlenecks in request handlers."

### Example 3: Rhetorical Setup

**Before:**
> "What if I told you that the garbage collector isn't causing your memory spikes? Here's what's actually happening: unbounded cache growth. Think about it."

**After:**
> "Unbounded cache growth causes the observed memory spikes, not the garbage collector."
