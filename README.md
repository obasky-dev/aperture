# Aperture

A proofing workspace for small commercial photography studios: open a shoot, mark the selects, send the proof, chase the client's picks, deliver. Built as the worked example for the desktop-designer skill.

**Live:** https://obasky-dev.github.io/aperture/

## What is in here

- `index.html` — six windows of one product: the shoots table at 1440 and 1024, the command palette, the light register, the delivery board, and the empty plus offline states.
- `vendor/` — the desktop window kit the skill ships: platform metrics, real traffic lights, the container-query collapse, keyed off `data-platform`, `data-size`, `data-theme`, `data-density`.

## Honest notes

- The photographs are Picsum stand-ins; the build uses the studio's own frames.
- Off macOS the UI face falls back to Instrument Sans, which stands in for SF Pro.
- This is round 1. The critique names five open defects, including no drawn focus state and no loading or error frame.
