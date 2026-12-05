/* ===== EDIT THIS: your brand and your drinks ===== */
const BRAND = { name: "Sip & Co", mark: "SIP", markSub: "& CO", cur: "$" };

const FLAVOURS = [
  { name: "Matcha Ritual", word: "MATCHA", type: "Iced matcha latte", tag: "Find your green moment.",
    desc: "Earthy matcha meets silky milk in a beautifully balanced iced creation.",
    tags: ["Whisked matcha", "Silky milk", "Over ice"], price: 6.25, deco: "leaf",
    c: { bg: "#2c5a38", bg2: "#5c9a5f", accent: "#f2d45c", liq1: "#8fc46a", liq2: "#4f8d4a", cream: "#e9f0d8", drizzle: "#9bc95e", straw: "#1f3d2a", deco: "#7fbf6a" } },
  { name: "Strawberry Crush", word: "CRUSH", type: "Strawberry cream shake", tag: "Fall for the flavour.",
    desc: "Fresh strawberries blended with cream and topped with a sweet swirl.",
    tags: ["Real strawberry", "Whipped cream", "Extra thick"], price: 6.75, deco: "berry",
    c: { bg: "#b8325c", bg2: "#ee7a9a", accent: "#ffe08a", liq1: "#ff8fab", liq2: "#e0436f", cream: "#fff1f4", drizzle: "#d6264f", straw: "#7a1738", deco: "#ff4d6d" } },
  { name: "Berry Dream", word: "DREAM", type: "Blueberry cloud smoothie", tag: "Taste something dreamy.",
    desc: "Blueberries and vanilla yoghurt whipped into a soft, cloud-like smoothie.",
    tags: ["Blueberry", "Vanilla yoghurt", "Light and fruity"], price: 6.5, deco: "berry",
    c: { bg: "#47308a", bg2: "#8267e0", accent: "#c9f27a", liq1: "#a78bfa", liq2: "#6340c8", cream: "#f1ebff", drizzle: "#4b2fa8", straw: "#2a1a63", deco: "#5b6bff" } },
  { name: "Caramel Cloud", word: "CLOUD", type: "Salted caramel cold coffee", tag: "Float into something sweet.",
    desc: "Smooth cold coffee with salted caramel and a fluffy cream top.",
    tags: ["Cold coffee", "Salted caramel", "Cream top"], price: 6, deco: "berry",
    c: { bg: "#74441f", bg2: "#c98d50", accent: "#ffd9a0", liq1: "#d9a066", liq2: "#8a5128", cream: "#fff3e2", drizzle: "#b5651d", straw: "#3d2210", deco: "#e0a35c" } },
  { name: "Mango Sunrise", word: "MANGO", type: "Mango lassi smoothie", tag: "Start your day sunny.",
    desc: "Ripe mango blended with creamy yoghurt and a pinch of cardamom.",
    tags: ["Ripe mango", "Creamy yoghurt", "Pinch of cardamom"], price: 5.75, deco: "berry",
    c: { bg: "#b54a0a", bg2: "#f5a03a", accent: "#fff1a8", liq1: "#ffc34d", liq2: "#f08a1c", cream: "#fff6e0", drizzle: "#e5701a", straw: "#7a3206", deco: "#ffb347" } },
  { name: "Coconut Breeze", word: "BREEZE", type: "Coconut pineapple cooler", tag: "Take an island break.",
    desc: "Chilled coconut water and pineapple with a splash of fresh lime.",
    tags: ["Coconut water", "Pineapple", "Fresh lime"], price: 5.5, deco: "berry",
    c: { bg: "#0f6b73", bg2: "#3fb7b0", accent: "#ffd27a", liq1: "#7fe0d6", liq2: "#2aa6a0", cream: "#e8fbf8", drizzle: "#17848a", straw: "#0a4147", deco: "#8be8dd" } }
];
const AUTO_MS = 1500; // flavour changes by itself every 1.5 seconds (1500 = 1.5 seconds, 3000 = 3 seconds)
const MUSIC_SRC = ""; // put your own music file name here, like "music.mp3" (empty = no music)
/* ================================================= */

const F = FLAVOURS, n = F.length, $ = id => document.getElementById(id);
const SIZES = [["Small", 0], ["Medium", .5], ["Large", 1]];
const MILKS = [["Oat", 0], ["Almond", 0], ["Coconut", .5]];
const ICES = ["Light", "Regular", "Extra"];
const EXTRAS = [["Cold foam", .5], ["Extra topping", .75], ["Honey drizzle", .5]];
const money = v => BRAND.cur + v.toFixed(2);
let i = 0, cnt = 0, st = { size: 1, milk: 0, ice: 1, ex: new Set() };

$('logo').textContent = BRAND.name.toUpperCase();
$('mk').textContent = BRAND.mark;
$('sb').textContent = BRAND.markSub;
document.title = BRAND.name;

const group = (g, items) => $('g-' + g).innerHTML = items.map((t, k) =>
  `<button type="button" data-g="${g}" data-i="${k}">${t}</button>`).join('');
group('size', SIZES.map(s => s[0]));
group('milk', MILKS.map(m => m[0]));
group('ice', ICES);
$('g-ex').innerHTML = EXTRAS.map((x, k) =>
  `<label class="ex"><input type="checkbox" data-x="${k}">${x[0]}<em>+${money(x[1])}</em></label>`).join('');
$('dots').innerHTML = F.map((f, k) =>
  `<button type="button" data-k="${k}" aria-label="${f.name}"><i style="background:${f.c.liq1}"></i></button>`).join('');
$('cards').innerHTML = F.map((f, k) =>
  `<button class="card" type="button" data-k="${k}"><span class="sw" style="background:linear-gradient(160deg,${f.c.liq1},${f.c.liq2})"></span><b>${f.name}</b><small>${f.type}</small><em>${money(f.price)}</em></button>`).join('');

const total = () => F[i].price + SIZES[st.size][1] + MILKS[st.milk][1] + [...st.ex].reduce((a, k) => a + EXTRAS[k][1], 0);
function refreshPanel() {
  document.querySelectorAll('[data-g]').forEach(b => b.setAttribute('aria-pressed', st[b.dataset.g] == b.dataset.i));
  $('tot').textContent = money(total());
}

function replay(el) { el.classList.remove('swap'); void el.getBoundingClientRect(); el.classList.add('swap'); }

function render() {
  const f = F[i], root = document.documentElement.style;
  for (const k in f.c) root.setProperty('--' + k, f.c[k]);
  document.body.dataset.deco = f.deco;
  $('word').textContent = f.word;
  $('copy').innerHTML =
    `<p class="eyebrow"><span>0${i + 1}/0${n}</span>${f.type}</p>
     <h1 class="title">${f.name}</h1>
     <p class="tagline">${f.tag}</p>
     <p class="desc">${f.desc}</p>
     <div class="tags">${f.tags.map(t => `<span>${t}</span>`).join('')}</div>
     <p class="from">From <b>${money(f.price)}</b></p>`;
  [...$('copy').children].forEach((c, k) => c.style.animationDelay = k * .07 + 's');
  ['copy', 'word', 'cup'].forEach(id => replay($(id)));
  document.querySelectorAll('#dots button').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  refreshPanel();
  schedule();
}
// slide the current drink out, then slide the next one in (d = 1 next, -1 previous)
let busy = false;
function change(k, d) {
  if (busy || k === i) return;
  busy = true;
  const root = document.documentElement.style;
  root.setProperty('--dx', (d < 0 ? 1 : -1) * 30 + 'vw');
  document.body.classList.add('leaving');
  setTimeout(() => {
    i = k;
    root.setProperty('--dx', (d < 0 ? -1 : 1) * 30 + 'vw');
    document.body.classList.remove('leaving');
    render();
    busy = false;
  }, 350);
}
const go = d => change((i + d + n) % n, d);

$('panel').addEventListener('click', e => {
  const b = e.target.closest('[data-g]');
  if (b) { st[b.dataset.g] = +b.dataset.i; refreshPanel(); }
});
$('panel').addEventListener('change', e => {
  const k = e.target.dataset.x;
  if (k !== undefined) { e.target.checked ? st.ex.add(+k) : st.ex.delete(+k); refreshPanel(); }
});
$('dots').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) change(+b.dataset.k, +b.dataset.k > i ? 1 : -1); });
$('cards').addEventListener('click', e => {
  const b = e.target.closest('[data-k]');
  if (b) { change(+b.dataset.k, +b.dataset.k > i ? 1 : -1); $('top').scrollIntoView({ behavior: 'smooth' }); }
});

let toastTimer;
$('add').onclick = () => {
  cnt++; $('cnt').textContent = cnt;
  const t = $('toast');
  t.textContent = `Added ${F[i].name}, ${SIZES[st.size][0].toLowerCase()}, ${money(total())}`;
  t.classList.add('on'); clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), 2200);
};

// auto-advance: keeps going without any clicking; only the Pause button or keyboard focus in the options panel stop it
let timer, playing = true, foc = false;
const prog = $('prog');
prog.style.setProperty('--dur', AUTO_MS + 'ms');
function schedule() {
  clearTimeout(timer);
  prog.classList.remove('run');
  if (!playing || foc) return;
  void prog.offsetWidth;
  prog.classList.add('run');
  timer = setTimeout(() => go(1), AUTO_MS);
}
const panel = $('panel');
panel.addEventListener('focusin', e => { foc = e.target.matches(':focus-visible'); schedule(); });
panel.addEventListener('focusout', () => { foc = false; schedule(); });
panel.addEventListener('click', schedule);
$('auto').onclick = () => {
  playing = !playing;
  $('auto').textContent = playing ? 'Pause slides' : 'Play slides';
  schedule();
};

// music: set MUSIC_SRC at the top to your own file and a Play music button appears (browsers need one click to start sound)
if (MUSIC_SRC) {
  const audio = new Audio(MUSIC_SRC), btn = $('music');
  audio.loop = true; audio.volume = .5;
  btn.hidden = false;
  btn.onclick = () => {
    if (audio.paused) audio.play().then(() => { btn.textContent = 'Pause music'; }).catch(() => { btn.textContent = 'Music file not found'; });
    else { audio.pause(); btn.textContent = 'Play music'; }
  };
}

// swipe left/right on the hero, or use the arrow keys
let sx = null;
const hero = $('top');
hero.addEventListener('pointerdown', e => { sx = e.target.closest('.panel,button') ? null : e.clientX; });
hero.addEventListener('pointerup', e => {
  if (sx === null) return;
  const dx = e.clientX - sx; sx = null;
  if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
});
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') go(1);
  if (e.key === 'ArrowLeft') go(-1);
});

render();
