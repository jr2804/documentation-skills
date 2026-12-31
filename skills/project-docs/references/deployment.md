# Documentation Deployment & CI

This guide covers building and deploying a static documentation site
(`zensical` or `mkdocs`) on the three common upstream hosts. The generated
template ships a ready-made GitHub Pages workflow; adapting it to GitLab or
Forgejo is a small diff.

## Common Prerequisites

Whatever the host, the deploy pipeline is the same shape:

1. **Build locally first**: `mise docs` must produce `site/` on your machine
   before you touch CI. If it fails locally it fails on the runner.
2. **CI runs the same commands**: install deps (`mise dev`) then
   `mise docs`; deploy the resulting `site/` directory. Never re-render the
   site in the deploy step.
3. **Trigger on `main` + docs paths only** so unrelated commits don't burn
   pipeline minutes (see the `paths:` filter in the template workflow).
4. **Keep `site/` out of git** — it is generated, not source (already in
   the template `.gitignore`).

## GitHub Pages (default, ships with the template)

`.github/workflows/docs.yml` uses the native Pages actions
(`configure-pages` / `upload-pages-artifact` / `deploy-pages`) — no extra
`GITHUB_TOKEN` permissions beyond what the actions grant themselves.

Setup (one time, in the repo web UI):

1. **Settings → Pages → Source**: select **"GitHub Actions"** (not
   "Deploy from a branch" — the workflow uploads an artifact instead).
2. Ensure **Settings → Pages** has `main` as the build branch if your
   deployment uses branch-based Pages instead of the artifact flow.
3. First successful run publishes to
   `https://<owner>.github.io/<repo>/`.

Notes:

- `permissions: contents: read, pages: write, id-token: write` in the
  workflow is required by `deploy-pages`; do not trim it.
- The `environment: github-pages` block makes the deploy appear as a
  protected environment with a visible URL in the Actions summary.
- If the repo is on a private fork, Pages still works — the site is only
  public if the repository is public.

## GitLab Pages

`.gitlab-ci.yml` (project root):

```yaml
pages:
  stage: deploy
  image: ghcr.io/astral-sh/uv:latest
  script:
    - uv sync --dev
    - uv run --link-mode=copy zensical build   # or: uv run mkdocs build --strict
    - mv site public
  artifacts:
    paths:
      - public
  rules:
    - if: $CI_COMMIT_BRANCH == "main"
```

GitLab deploys whatever is inside the `public/` artifact directory, so the
only real change vs. GitHub is `mv site public`. The site lands at
`https://<group>.gitlab.io/<project>/`.

Note: `uv run --link-mode=copy` matters here too — zensical's watcher
panics under symlink link mode, and container runners commonly default to
symlinks.

## Forgejo / Gitea Pages

Forgejo Actions is GitHub Actions-compatible, but Pages deploys through the
`forgejo/pages-action`:

```yaml
name: docs
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    permissions:
      contents: write
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v6
        with:
          python-version: "3.13"
      - uses: astral-sh/setup-uv@v5
      - uses: jdx/mise-action@v2
        with:
          install: true
      - run: mise dev
      - run: mise docs
      - uses: forgejo/pages-action@v3
        with:
          publish_dir: ./site
```

Setup:

1. **Forgejo instance admin** must enable Actions and Pages for the
   instance (`app.ini`: `[actions] ENABLED = true`,
   `[server]` page settings).
2. In the repo web UI: **Settings → Pages** — enable Pages, pick branch or
   the `forgejo-pages` deployment workflow (the action pushes to it).
3. Site lands at `https://<forgejo-domain>/<owner>/<repo>/` (or a custom
   sub-domain if configured).

## Common Failure Modes

| Symptom | Cause & fix |
| ------- | ----------- |
| `Permission denied` / `403` in deploy step | Pages source is set to "Deploy from a branch" instead of the Action/artifact flow; or workflow `permissions` block was trimmed. |
| Site builds locally but not in CI | Runner lacks a step (`mise dev`, `setup-python`, `setup-uv`) or the workflow `paths:` filter skipped the run. Check the Actions log for which step failed. |
| zensical panic in CI but not locally | uv link mode: runner env sets `UV_LINK_MODE=symlink`. Use `uv run --link-mode=copy zensical build` (the template docs task already does). |
| Pages shows 404 after a "successful" run | Empty/invalid `site/` artifact, or Pages source still pointing at a stale branch. Confirm `site/index.html` exists in the artifact. |
| Stale docs after push to a non-`main` branch | `paths:` + `branches:` filters intentionally limit runs. Push to `main` (or add your branch) to trigger. |
