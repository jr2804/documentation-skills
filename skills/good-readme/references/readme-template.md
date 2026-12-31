# README Template

Copy the structure below into `README.md` and replace every placeholder with
source-grounded facts. Delete sections that do not apply.

````markdown
# Project Name

[Useful badges only — CI, release, supported runtime, license]

> One sentence that states what this is and why the reader should care.

## Highlights

- Concrete outcome or capability made easy
- Another user-facing selling point
- Key differentiator with proof if available

## Overview

Two to four sentences explaining what the project does, how it works, who
made it, and where it fits. State important limitations honestly.

### Authors

Credit the author or organization and link to their site or profile.

## Installation

Show the simplest install command for the target ecosystem and state minimum
requirements (runtime version, OS, external services).

```bash
# replace with the real install command
uv add project-name
```

## Usage

Show the project in action with one to three minimal, tested examples. Include
expected output, a screenshot, or a short example so readers know it worked.

```python
import project_name

result = project_name.do_something()
print(result)
```

## Documentation

Link to the documentation site, tutorials, API reference, changelog, and
examples. Keep deep dives out of the README.

## Contributing and feedback

Invite bug reports and feature requests. Link `CONTRIBUTING.md`, a development
guide, or Discussions if present.

## License

State the license and link to `LICENSE`.
````

## Section notes

- **Badges**: remove any badge that does not carry useful signal.
- **Highlights**: keep to 3–6 short bullets; lead with outcomes, not internals.
- **Installation**: do not put contributor build steps here. Link them near
  the bottom or in `CONTRIBUTING.md`.
- **Usage**: prefer a real output or screenshot over a long feature list.
- **Visuals**: if the project has a custom hero or diagram, embed it with
  `width="100%"` and useful alt text, for example:

  ```html
  <p align="center">
    <img src="./assets/readme/hero.svg" width="100%" alt="Project name and one-line value">
  </p>
  ```

- **Placeholders**: remove every bracketed placeholder and instruction comment
  before publishing.

This template adapts the CC0 template by Bane Sullivan
(<https://github.com/banesullivan/README>).
