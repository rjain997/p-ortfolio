# DevOps Portfolio — Jordan Lee (template)

A single-page portfolio site styled like a deployment dashboard, with an
animated CI/CD pipeline as the hero. Plain HTML/CSS/JS — no build step,
no framework, no dependencies except a Google Fonts link.

## Files
- `index.html` — all page content
- `style.css` — all styling (design tokens live at the top as CSS variables)
- `script.js` — animates the hero pipeline stages on load
- `resume-placeholder.txt` — swap this for your real resume PDF

## Customize it — find/replace these

1. **Name & title** — search `index.html` for "Jordan Lee" and the role line
   "DevOps & Platform Engineer" near the top of `<body>`.
2. **About section** (`id="about"`) — bio text and the four stat numbers.
3. **Stack** (`id="stack"`) — edit the `<li>` tags inside each `.tag-list`
   to match tools you actually use. Add or remove `.catalog-card` blocks
   for more/fewer categories.
4. **Experience** (`id="log"`) — each `<article class="entry">` is one job.
   Copy/paste the block to add more, or delete ones you don't need.
5. **Projects** (`id="projects"`) — each `.repo-card` is one project.
   Swap in real repo names, descriptions, and metrics you can back up in
   an interview (this matters more than the number itself — be ready to
   explain how you measured it).
6. **Contact** (`id="contact"`) — update the email, GitHub, and LinkedIn
   links in the terminal block.
7. **Resume download** — replace `resume-placeholder.txt` with your actual
   resume (PDF recommended) and update the `href` on the "Download résumé"
   button in the hero section to point to it.
8. **Page title & meta description** — in the `<head>`, update `<title>`
   and the `<meta name="description">` tag.

## Preview locally
Just open `index.html` in a browser — no server needed. If you want a
local server (some browsers restrict `file://` for certain features):

```bash
# Python
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy it (free options)
- **GitHub Pages**: push this folder to a repo, then enable Pages in
  repo Settings → Pages → deploy from branch.
- **Netlify / Vercel**: drag-and-drop the folder onto their web dashboard,
  or connect the GitHub repo for auto-deploys.
- **Cloudflare Pages**: same drag-and-drop or Git-connected flow.

Any of these give you a live URL you can put on your resume and LinkedIn —
which, for a DevOps role, is a nice small signal that you can ship your
own stuff, not just talk about shipping.

## Notes on the design
- Colors and type are defined as CSS variables at the top of `style.css`
  under `:root` — change the palette in one place if you want a different
  look.
- The hero pipeline animation respects `prefers-reduced-motion` and jumps
  straight to the finished state if a visitor has that setting on.
- No analytics, no tracking, no external JS besides the Google Fonts
  stylesheet link.
