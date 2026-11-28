# Structure steering

```
index.html                  — page structure only, no inline styles/scripts
styles.css                  — all styling; sizes via CSS variables
app.js                      — all behaviour; plain JS, no framework, no build
data/headlines.json         — headlines (rewritten daily by the Action)
scripts/fetch-news.mjs      — RSS -> JSON, Node built-ins only, no deps
.github/workflows/fetch-news.yml — daily refresh job
.kiro/specs/silver-surfer/  — requirements.md, design.md, tasks.md
.kiro/steering/             — product.md, structure.md, tech.md
.kiro/hooks/                — automation hooks
```

## Rules
- Keep it static: no build step, no bundler, no framework.
- `index.html` must work by opening the file or from any static host.
- Never add anything to `.gitignore` that hides the `.kiro` directory.
- `data/headlines.json` is generated; `scripts/fetch-news.mjs` is the
  only thing that writes it.
