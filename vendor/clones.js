// Renders 02 to 04 from the 01 window, so the sheet has one source of truth.
// Loaded before desktop.js: chrome is injected into every .window afterwards.
(() => {
  const main = document.querySelector('#main');
  const host = document.querySelector('#clones');
  if (!main || !host) return;

  function render(name, cap, attrs, decorate) {
    const plate = document.createElement('div');
    plate.className = 'plate';
    const caption = document.createElement('div');
    caption.className = 'cap';
    caption.innerHTML = cap;
    const clone = main.cloneNode(true);
    clone.removeAttribute('id');
    clone.dataset.name = name;
    for (const [k, v] of Object.entries(attrs)) clone.setAttribute(k, v);
    if (decorate) decorate(clone);
    plate.appendChild(caption);
    plate.appendChild(clone);
    host.appendChild(plate);
  }

  render('02-shoots-1024',
    '<b>02 · Shoots at 1024</b> — 1024 × 700 · the inspector drops, the sidebar narrows<span>same window, narrower: nothing clips</span>',
    { 'data-size': '1024x700', 'data-menubar': 'false' });

  render('03-palette',
    '<b>03 · ⌘K</b> — 1440 × 900 · every command, one keystroke away<span>the second navigation system</span>',
    { 'data-size': '1440x900' },
    (w) => {
      const scrim = document.createElement('div');
      scrim.className = 'scrim';
      const pal = document.createElement('div');
      pal.className = 'palette';
      pal.innerHTML = [
        '<input value="deliver" aria-label="Command" readonly>',
        '<div style="padding:6px 8px 10px">',
        '<div class="group">Actions</div>',
        '<div class="cmd is-active"><svg class="i" viewBox="0 0 16 16"><path d="M3 8l4 4 6-7"/></svg>Deliver 14 selects<span class="kbd">⌘⏎</span></div>',
        '<div class="cmd"><svg class="i" viewBox="0 0 16 16"><path d="M4 2h6l3 3v9H4z"/><path d="M6 9h5"/></svg>Export proof as PDF<span class="kbd">⇧⌘E</span></div>',
        '<div class="cmd"><svg class="i" viewBox="0 0 16 16"><rect x="3" y="3" width="10" height="10" rx="1"/></svg>Duplicate shoot<span class="kbd">⌘D</span></div>',
        '<div class="group">Go to</div>',
        '<div class="cmd"><svg class="i" viewBox="0 0 16 16"><circle cx="8" cy="8" r="5"/></svg>Ferndale Ceramics — winter range<span class="hint">delivered 04 Nov</span></div>',
        '<div class="cmd"><svg class="i" viewBox="0 0 16 16"><circle cx="8" cy="8" r="5"/></svg>Tide Travel — Hardanger<span class="hint">delivered 28 Oct</span></div>',
        '</div>'
      ].join('');
      w.appendChild(scrim);
      w.appendChild(pal);
    });

  render('04-light',
    '<b>04 · Light</b> — 1280 × 800 · the contact-sheet register, same structure<span>a second design, not an inversion</span>',
    { 'data-size': '1280x800', 'data-theme': 'light', 'data-menubar': 'false' });
})();
