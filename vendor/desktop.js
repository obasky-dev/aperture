// Desktop window chrome.
// Injects the platform's window controls and title into every .window, so no
// mockup fakes them differently. See desktop.css for the data-* options.
(() => {
  const mac = '<div class="tl" aria-hidden="true"><i class="close"></i><i class="min"></i><i class="zoom"></i></div>';
  const win = '<div class="caps" aria-hidden="true">' +
      '<button tabindex="-1" aria-label="Minimize"><svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 5h6" stroke="currentColor" stroke-width="1"/></svg></button>' +
      '<button tabindex="-1" aria-label="Maximize"><svg width="10" height="10" viewBox="0 0 10 10"><rect x="2" y="2" width="6" height="6" fill="none" stroke="currentColor" stroke-width="1"/></svg></button>' +
      '<button tabindex="-1" class="close" aria-label="Close"><svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 2l6 6M8 2l-6 6" stroke="currentColor" stroke-width="1"/></svg></button>' +
    '</div>';
  const linux = '<div class="caps" aria-hidden="true">' +
      '<button tabindex="-1" aria-label="Main menu"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 5h10M3 8h10M3 11h10" stroke="currentColor" stroke-width="1.4"/></svg></button>' +
      '<button tabindex="-1" aria-label="Close"><svg width="14" height="14" viewBox="0 0 14 14"><path d="M4 4l6 6M10 4l-6 6" stroke="currentColor" stroke-width="1.4"/></svg></button>' +
    '</div>';

  for (const w of document.querySelectorAll('.window')) {
    const platform = w.dataset.platform || 'macos';
    const title = w.dataset.title || w.dataset.name || 'Untitled';
    const bar = w.querySelector(':scope > .titlebar');
    if (!bar) continue;

    if (platform === 'macos') bar.insertAdjacentHTML('afterbegin', mac);
    if (platform === 'windows' || platform === 'linux') bar.insertAdjacentHTML('beforeend', platform === 'windows' ? win : linux);

    if (!bar.querySelector('.tb-title')) {
      const t = document.createElement('span');
      t.className = 'tb-title';
      t.textContent = title;
      bar.appendChild(t);
    }

    if (w.dataset.menubar === 'true') {
      const menu = document.createElement('div');
      menu.className = 'menubar';
      menu.innerHTML = '<span class="apple"></span><span>' + title.split(' — ')[0] + '</span><span>File</span><span>Edit</span><span>View</span><span>Window</span><span>Help</span>';
      w.insertBefore(menu, w.firstChild);
    }
  }
})();
