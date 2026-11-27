# Aperture

A proofing workspace for small commercial photography studios: open a shoot, mark the selects, send the proof, chase the client's picks, deliver. Built as the worked example for the desktop-designer skill.

**Live:** https://obasky-dev.github.io/aperture/

## The pages

- **Shoots** — `index.html`. The three-pane window at 1440, then the same window at 1024 (inspector drops, sidebar narrows), with the command palette open, and in the light register. The variants are cloned from the one window by `vendor/clones.js`, so there is a single source of truth.
- **Board** — `board.html`. The delivery board: three states, the shoot's own frame on each card.
- **States** — `states.html`. First run, an offline banner with queued edits, and an inspector holding nothing.

## The kit

`vendor/` is the window kit the skill ships, split so it can be read:

- `kit-window.css` — frame, size and density switches, titles, the dark theme
- `kit-body.css` — traffic lights and caption buttons, toolbar, sidebar, inspector, status bar
- `kit-states.css` — tables, focus ring, empty and error states, palette, menu bar
- `aperture.css` — this product's tokens, page frame, nav
- `surfaces.css` — this product's components: table, inspector, board cards
- `desktop.js` — injects the platform's chrome; `clones.js` — the variant renders

Platform behaviour is keyed off `data-platform`, `data-size`, `data-theme`, `data-density`; no window hand-draws its own chrome.

## Honest notes

- The photographs are Picsum stand-ins; the studio's own frames go here.
- Off macOS the UI face falls back to Instrument Sans, standing in for SF Pro.
- This is round 1. The critique names five open defects, including no drawn focus state and no loading frame.
