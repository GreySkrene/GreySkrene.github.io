import './fonts.css';
import './style.css';
import { person, projects } from './content.js';
import { art } from './art.js';

const storage = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(`portfolio:${key}`)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(`portfolio:${key}`, JSON.stringify(value)); } catch { /* Remains usable without storage. */ } },
};
const media = matchMedia('(prefers-reduced-motion: reduce)');
let motion = storage.get('motion', !media.matches);
let scene;
const themeId = 'forma';
const external = (url, text, cls = '') => `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${text}<span class="sr-only"> (opens in a new tab)</span></a>`;
const chip = p => `<span class="project-status">${p.status}</span>`;

function enhancePortfolio() {
  document.querySelector('.motion-toggle').addEventListener('click', () => setMotion(!motion));
  document.querySelector('.perspective').addEventListener('click', () => document.querySelector('[data-scene]').dispatchEvent(new Event('minerva:perspective')));
  document.querySelector('.copy-email').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(person.email); toast('Email address copied.'); }
    catch { toast(`Email: ${person.email}`); }
  });
  const track = document.querySelector('.editorial-track');
  if (track) {
    const previous = document.querySelector('.gallery-prev'), next = document.querySelector('.gallery-next');
    const update = () => { previous.disabled = track.scrollLeft < 5; next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 5; };
    previous.addEventListener('click', () => track.scrollBy({ left: -track.clientWidth * .82, behavior: motion ? 'smooth' : 'instant' }));
    next.addEventListener('click', () => track.scrollBy({ left: track.clientWidth * .82, behavior: motion ? 'smooth' : 'instant' }));
    track.addEventListener('scroll', update, { passive: true }); new ResizeObserver(update).observe(track); update();
  }
  setupDialog();
  import('./scene.js').then(({ createScene }) => {
    scene = createScene(document.querySelector('[data-scene]'), themeId, { moving: motion });
  }).catch(() => { document.querySelector('[data-scene]').dataset.render = 'fallback'; });
}


function setupDialog() {
  const dialog = document.querySelector('.project-dialog'), body = dialog.querySelector('.dialog-body');
  let opener, previousHash = '#work', current = 0;
  const show = (id, updateHistory = true) => {
    const index = projects.findIndex(p => p.id === id); if (index === -1) return;
    if (!dialog.open) { opener = document.activeElement; previousHash = location.hash.startsWith('#project-') ? '#work' : location.hash; }
    current = index;
    const p = projects[index];
    body.innerHTML = `<div class="dialog-art">${art(p.art, p.color)}</div><div class="dialog-copy"><p class="eyebrow">${p.category}</p><h2 id="dialog-title">${p.fullName || p.name}</h2><p class="dialog-lead">${p.short}</p>${chip(p)}<p>${p.description}</p><dl><div><dt>The challenge</dt><dd>${p.challenge}</dd></div><div><dt>The approach</dt><dd>${p.approach}</dd></div><div><dt>The principle</dt><dd>${p.principle}</dd></div></dl><h3>What matters</h3><ul>${p.takeaways.map(t => `<li>${t}</li>`).join('')}</ul>${p.url ? external(p.url, 'Explore the repository', 'button button-primary') : '<p class="private-explanation">The source is private. This summary describes the project at a public-safe level; it does not expose implementation details.</p>'}<p class="art-note">Original concept illustration, not a product screenshot.</p><div class="dialog-pagination"><button type="button" data-project="${projects[(index - 1 + projects.length) % projects.length].id}">Previous project</button><span>${index + 1} of ${projects.length}</span><button type="button" data-project="${projects[(index + 1) % projects.length].id}">Next project</button></div></div>`;
    if (!dialog.open) { dialog.showModal(); document.body.classList.add('dialog-open'); }
    dialog.scrollTop = 0;
    if (updateHistory) history.replaceState(null, '', `#project-${id}`);
  };
  document.addEventListener('click', e => { const target = e.target.closest('[data-project]'); if (target) show(target.dataset.project); });
  const close = () => dialog.close();
  dialog.querySelector('.dialog-close').addEventListener('click', close);
  dialog.addEventListener('click', e => { if (e.target === dialog) { const rect = dialog.getBoundingClientRect(); if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) close(); } });
  dialog.addEventListener('close', () => { document.body.classList.remove('dialog-open'); if (location.hash.startsWith('#project-')) history.replaceState(null, '', previousHash || location.pathname); opener?.focus({ preventScroll: true }); });
  const fromHash = () => { if (location.hash.startsWith('#project-')) show(location.hash.slice(9), false); else if (dialog.open) close(); };
  window.addEventListener('hashchange', fromHash); fromHash();
}

function toast(message) {
  const el = document.querySelector('.toast'); el.textContent = message; el.classList.add('visible'); clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove('visible'), 4000);
}

function setMotion(value, persist = true) {
  motion = value; if (persist) storage.set('motion', value);
  document.documentElement.dataset.motion = value ? 'on' : 'off';
  const button = document.querySelector('.motion-toggle');
  if (button) { button.textContent = `Motion ${value ? 'on' : 'off'}`; button.setAttribute('aria-pressed', value); }
  scene?.setMotion(value);
}

media.addEventListener('change', event => setMotion(!event.matches, false));
enhancePortfolio();
setMotion(motion, false);
window.addEventListener('pagehide', event => { if (!event.persisted) scene?.dispose(); });
window.addEventListener('pageshow', event => { if (event.persisted) scene?.setMotion(motion); });
