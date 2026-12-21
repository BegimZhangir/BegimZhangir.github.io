# begim.net

A Jekyll site, built by GitHub Pages from `docs/` on the `gh-pages` branch.

## Adding writing

Create a Markdown file named `YYYY-MM-DD-some-title.md`:

- essays go in `docs/_essays/` and appear at `/essays/some-title/`
- short posts go in `docs/_posts/` and appear at `/posts/some-title/`

```markdown
---
title: "Some Title"
description: "Optional one-line summary for search engines and link previews."
---

The text.
```

The home page lists each section newest first. The blurb is `description` in `docs/_config.yml`.

## Previewing

```bash
cd docs
bundle install
bundle exec jekyll serve
```
