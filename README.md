# ZLINE: Nissan Z forum (MVP)

A clickable mockup of a modern community forum for every Nissan Z generation, from the S30 to the RZ34. It is a front-end prototype with sample content. There is no backend, and saved items stay in the browser.

## Features
- Feed of threads with filters and sorting, grouped by Z generation and category.
- Thread pages with replies, reactions, a solved answer, DIY guides, build journals and marketplace posts.
- Search, a saved threads page, and a garage where you pick your Z generations.
- Dark mode by default, with a light mode. Works on desktop, tablet and phone.

## Run it
Needs Node.js 20 or newer.

    npm install
    npm run dev

Then open the local address shown in the terminal.

    npm run build     # production build in dist/

## Built with
Vite, React, TypeScript, Tailwind CSS and React Router.

## Docs
- `spec.md`: the build spec (design, data model, layout and QA checklist).
- `QA.md`: results of the QA pass.
