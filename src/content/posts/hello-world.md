---
title: "Hello, baires.ai"
date: 2026-12-13
description: "First note on baires.ai: Markdown, build-time KaTeX math, tags, RSS, and Cloudflare Workers."
tags: ["meta", "math", "systems"]
---

Welcome to **baires.ai**. This site is a lightweight academic-style notebook built with Astro and deployed on Cloudflare Workers.

## Math rendering (build-time KaTeX)

Inline math like $e^{i\pi} + 1 = 0$ and display equations compile at build time with zero client-side JavaScript:

$$
\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}.
$$

<div class="theorem">
  <div class="theorem-title">Proposition 1 (Static reading, dynamic endpoints).</div>
  Markdown posts compile to zero-JS static HTML served from the edge, while server routes under <code>/api/*</code> run on demand inside Cloudflare Workers.
</div>

<div class="proof">
  Every page under <code>src/pages/</code> is prerendered by default; any route exporting <code>prerender = false</code> executes on Cloudflare Workers with access to encrypted secrets and bindings.
</div>

## Next

- Drop new Markdown notes in `src/content/posts/`.
- Mount standalone static projects under `public/<project>/`.
- Add payment or webhook endpoints under `src/pages/api/`.
