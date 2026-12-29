// Switches between the plain site and the visual version, and remembers the choice.
const root = document.documentElement;
const host = document.getElementById('visual-page');
const box = document.querySelector('.who select'); // only on the home page
let shadow;

const remember = (on) => { try { on ? localStorage.setItem('look', 'visual') : localStorage.removeItem('look'); } catch {} };
const remembered = () => { try { return localStorage.getItem('look') === 'visual'; } catch { return false; } };

function build() {
  if (shadow) return;
  shadow = host.attachShadow({ mode: 'open' });
  shadow.append(document.getElementById('visual-template').content.cloneNode(true));
  shadow.querySelector('.tnr').addEventListener('click', () => leave('new'));
  const pick = shadow.querySelector('select');
  pick?.addEventListener('change', () => { const who = pick.value; pick.value = 'vis'; leave(who); });
}
function enter() {
  remember(true);
  build();
  root.classList.add('visual');
  scrollTo(0, 0);
  shadow.querySelector('select')?.focus({ preventScroll: true });
}
function leave(who) {
  remember(false);
  root.classList.remove('visual');
  scrollTo(0, 0);
  if (!box) return;
  box.value = who;
  box.dispatchEvent(new Event('change'));
  box.focus({ preventScroll: true });
}

// The home page box: "a visual person" opens the visual version, and never reaches the page's own script.
box?.addEventListener('change', (e) => {
  if (box.value !== 'vis') return;
  e.stopImmediatePropagation();
  box.value = document.getElementById('main').dataset.who;
  enter();
}, { capture: true });

if (root.classList.contains('visual')) {
  build();
  // Links such as /work/#emergence-ai: the browser can't find the target inside the shadow root, so go there ourselves.
  const jump = () => { if (location.hash.length > 1) shadow.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView(); };
  jump();
  const y = scrollY;
  document.fonts?.ready.then(() => { if (scrollY === y) jump(); }); // the font can shift the page a little
}
// Back and forward can restore a page from before the choice changed.
addEventListener('pageshow', (e) => {
  if (!e.persisted) return;
  if (remembered()) build();
  root.classList.toggle('visual', remembered());
});
