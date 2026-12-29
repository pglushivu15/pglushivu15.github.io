# AI Jobs Station × Better Explainer — Official Hub

Consolidated static website for **AI Jobs Station** (daily job apply links, interview prep PDFs, hiring reels) and **Better Explainer** (visual AI & engineering explainers on YouTube & Instagram).

## How to Update Daily (Takes 30 Seconds)
1. Open [`data/site-data.js`](data/site-data.js) right on GitHub and click the **Edit (pencil)** icon.
2. Add your newest job apply link to the top of `jobs: [...]` (or use the **Creator Quick-Add Tool** link in the website footer to auto-generate the JSON snippet!).
3. To upload real PDF files, drop them into `assets/docs/` and point `fileUrl` to `assets/docs/your-file.pdf`.
4. Commit the change — GitHub Pages automatically updates your live site within ~30–60 seconds.

## Pages Included
- `index.html` — Live Daily Jobs Departure Board, search/filters, saved apply list, Prep Vault preview, and dual-channel video shelves.
- `prep.html` — Full Preparation Vault (PDFs, roadmaps, cheatsheets) + browser-saved Off-Campus Readiness Checklist.
- `explainer.html` — Dedicated Cobalt Blueprint showcase for **Better Explainer**.
