# Portfolio

Static portfolio site (no build step), hosted on GitHub Pages.

```
.
├── index.html          page structure
├── css/styles.css      all styling + light/dark themes
├── js/
│   ├── config.js       ALL editable content (bio, jobs, projects, skills, certs, links)
│   ├── main.js         renders sections, cursor, theme toggle, contact form, scroll reveal
│   ├── orbit.js        canvas orbit of logo badges around the terminal
│   └── terminal.js     terminal typewriter animation
├── logos/              SVGs used by the orbit (names must match config.js)
└── .nojekyll           tells GitHub Pages to serve files as-is
```

Script order in `index.html` matters: `config.js` first.

## Local preview
    python3 -m http.server 8000   # then open http://localhost:8000

## Deploy
Push to the branch GitHub Pages serves (Settings → Pages).
