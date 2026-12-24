// Immani Kids (phone web-app)
const $ = (id) => document.getElementById(id);
const store = {
  get: (k, d) => { try { const v = localStorage.getItem('immani.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set: (k, v) => localStorage.setItem('immani.' + k, JSON.stringify(v))
};

// ---------- Safety filter ----------
const BLOCK_DOMAINS = ['pornhub.com', 'xvideos.com', 'xnxx.com', 'xhamster.com', 'redtube.com', 'youporn.com', 'tube8.com', 'spankbang.com',
  'brazzers.com', 'onlyfans.com', 'fansly.com', 'chaturbate.com', 'stripchat.com', 'livejasmin.com', 'bongacams.com', 'cam4.com',
  'myfreecams.com', 'eporner.com', 'motherless.com', 'rule34.xxx', 'e621.net', 'nhentai.net', 'hanime.tv', 'literotica.com',
  'adultfriendfinder.com', 'ashleymadison.com', 'tinder.com', 'grindr.com', 'bumble.com', 'omegle.com', 'chatroulette.com', 'ome.tv',
  'chatrandom.com', 'emeraldchat.com', '4chan.org', '4channel.org', '8kun.top', 'reddit.com', 'redd.it', 'bestgore.com', 'kiwifarms.net',
  'liveleak.com', 'bet365.com', 'stake.com', 'draftkings.com', 'fanduel.com', 'pokerstars.com', 'betway.com', 'williamhill.com',
  'paddypower.com', 'betfair.com', '888casino.com', 'roobet.com', 'bovada.lv', 'casino.com'];
const BLOCK_HOST_WORDS = ['porn', 'xxx', 'hentai', 'nsfw', 'xvideo', 'xhamster', 'onlyfans', 'camgirl', 'webcamsex', 'escort', 'erotic',
  'fetish', 'bdsm', 'milf', 'nude', 'naked', 'casino', 'gambl', 'poker', 'sportsbook', 'gore'];
const BLOCK_HOST_TOKENS = ['sex', 'sexy', 'adult', 'cams', 'bet', 'bets', 'betting', 'slots', 'dating', 'hookup', 'vape', 'weed'];
const BLOCK_SEARCH = /\b(porn\w*|sex\w*|xxx|nude\w*|naked|nsfw|hentai|boobs?|tits|dick|penis|vagina|pussy|fuck\w*|shit|bitch|cunt|erotic\w*|fetish|onlyfans|strip ?club|escort\w*|gore|beheading|suicide methods|how to kill|casino|gambling|betting|weed|cocaine|meth)\b/i;
const cleanHost = (s) => s.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0];
const hostMatches = (host, list) => list.some((d) => d && (host === d || host.endsWith('.' + d)));

let parent = Object.assign({ pinHash: null, blocked: [], allowed: [], engine: 'kiddle', lock: 0,
  night: { on: false, start: '20:00', end: '07:00' }, nightSkip: 0 }, store.get('parent', {}));
const saveParent = () => store.set('parent', parent);

function siteBlockReason(url) {
  let u; try { u = new URL(url); } catch { return 'That address looks wrong.'; }
  if (!/^https?:$/.test(u.protocol)) return 'That kind of link is not allowed.';
  const host = u.hostname.toLowerCase().replace(/^www\./, '');
  if (hostMatches(host, parent.allowed.map(cleanHost))) return null;
  if (hostMatches(host, parent.blocked.map(cleanHost))) return 'A grown-up blocked this website.';
  if (hostMatches(host, BLOCK_DOMAINS) || BLOCK_HOST_WORDS.some((w) => host.includes(w)) ||
      host.split(/[.\-]/).some((t) => BLOCK_HOST_TOKENS.includes(t))) return 'This website is not for kids.';
  if (BLOCK_SEARCH.test(decodeURIComponent(u.search))) return 'That is not for kids.';
  return null;
}

function toUrl(text) {
  const s = text.trim();
  if (/^https?:\/\//i.test(s)) return { url: s, search: false };
  if (!/\s/.test(s) && /^[^.\s]+\.[^\s]{2,}/.test(s)) return { url: 'https://' + s, search: false };
  const q = encodeURIComponent(s);
  return { url: parent.engine === 'google' ? 'https://www.google.com/search?safe=active&q=' + q : 'https://www.kiddle.co/s.php?q=' + q, search: true, q: s };
}

function go(text) {
  if (lockedNow() || !parent.pinHash) return;
  const t = toUrl(text);
  if (t.search && BLOCK_SEARCH.test(t.q)) return showBlocked('That search is not for kids.', text);
  const why = siteBlockReason(t.url);
  if (why) return showBlocked(why, text);
  addHistory(t.search ? '🔎 ' + t.q : t.url);
  store.set('lastSite', t.url);
  confetti(innerWidth / 2, innerHeight / 2, 60);
  setTimeout(() => { location.href = t.url; }, 400);
}

function showBlocked(why, what) {
  addHistory('🚫 ' + what);
  $('blockwhy').textContent = 'Hoot the owl says: ' + why;
  $('blocked').hidden = false;
  setTimeout(() => say($('hoot'), 'I keep you safe online! 🦉'), 500);
}
$('blockok').onclick = (e) => { confetti(e.clientX, e.clientY, 50); $('blocked').hidden = true; $('q').value = ''; };
$('hoot').onclick = () => { hop($('hoot')); say($('hoot'), pick(FACTS)); };

function addHistory(s) { const h = store.get('history', []); h.unshift({ s, at: Date.now() }); store.set('history', h.slice(0, 100)); }

// ---------- Home page ----------
const SITES = [
  ['https://immanuelmayne.github.io/ImmaniVerse/', '🚀', 'ImmaniVerse', '#c9b8ff'],
  ['https://pbskids.org', '🦄', 'PBS Kids', '#ffb3d1'], ['https://kids.nationalgeographic.com', '🐼', 'Nat Geo Kids', '#a8e6c0'],
  ['https://www.khanacademy.org', '🧮', 'Khan Academy', '#a8dcff'], ['https://scratch.mit.edu', '🐱', 'Scratch', '#ffd98a'],
  ['https://www.youtubekids.com', '📺', 'YouTube Kids', '#ffb0a8'], ['https://www.kiddle.co', '🔎', 'Kiddle', '#d5ccff'],
  ['https://www.coolmathgames.com', '🎮', 'Math Games', '#a8e6c0'], ['https://www.storylineonline.net', '📚', 'Stories', '#ffb3d1']
];
SITES.forEach(([url, icon, name, c], i) => {
  const a = document.createElement('a');
  a.href = url; a.style.setProperty('--c', c); a.className = 'pop-in' + (i === 0 ? ' wide' : ''); a.style.animationDelay = 0.2 + i * 0.06 + 's';
  a.innerHTML = `<span>${icon}</span>${name}`;
  a.onclick = (e) => { e.preventDefault(); go(url); };
  $('grid').appendChild(a);
});
$('f').onsubmit = (e) => { e.preventDefault(); $('q').blur(); if ($('q').value.trim()) go($('q').value); };

const COLS = ['#ff6fae', '#ff9a4d', '#ffc23d', '#4fd18b', '#3db8ff', '#7c5cff'];
$('title').innerHTML = [...'Immani Kids'].map((ch, i) => ch === ' ' ? ' ' : `<span style="color:${COLS[i % 6]};animation-delay:${i * 0.12}s">${ch}</span>`).join('');
const hr = new Date().getHours();
$('greet').textContent = hr < 12 ? 'Good morning, explorer! ☀️' : hr < 18 ? 'Good afternoon, explorer! 🌈' : 'Good evening, explorer! 🌙';

// Characters
$('logo').innerHTML = Characters.bloop; $('bloop').innerHTML = Characters.bloop; $('twinkle').innerHTML = Characters.twinkle;
$('mochi').innerHTML = Characters.mochi; $('zoomy').innerHTML = Characters.zoomy; $('hoot').innerHTML = Characters.hoot; $('sleepy').innerHTML = Characters.bloop;
$('bloop').onclick = (e) => { hop($('bloop')); say($('bloop'), pick(JOKES)); confetti(e.clientX, e.clientY, 40); };
$('twinkle').onclick = (e) => { hop($('twinkle')); say($('twinkle'), pick(FACTS)); confetti(e.clientX, e.clientY, 40); };
$('mochi').onclick = (e) => { say($('mochi'), pick(['Meow! 😺', 'Purrrr... 💕', 'You found me! 🙈', 'Boop! 🐾', "Let's learn something cool! 📚"])); confetti(e.clientX, e.clientY, 30); };
$('zoomy').onclick = (e) => {
  const z = $('zoomy'); z.classList.remove('loop'); void z.offsetWidth; z.classList.add('loop');
  say(z, pick(['Wheee! 🚀', 'Turbo boost! 🔥', 'To the moon! 🌙', 'Loop-de-loop! 🌀', '3... 2... 1... BLAST OFF! 💥']), 2200);
  confetti(e.clientX, e.clientY, 45);
  const fly = z.getAnimations().find((a) => a.animationName === 'fly');
  if (fly) { fly.playbackRate = 4; setTimeout(() => { fly.playbackRate = 1; }, 1200); }
};
$('zoomy').addEventListener('animationend', (e) => { if (e.animationName === 'loopdeloop') $('zoomy').classList.remove('loop'); });
$('logo').onclick = (e) => confetti(e.clientX, e.clientY, 30);
setTimeout(() => say($('bloop'), "Hi! I'm Bloop! Tap me for a joke! 🤖"), 900);
for (let i = 0; i < 8; i++) {
  const b = document.createElement('div'); b.className = 'bg-bubble'; const s = 12 + Math.random() * 26;
  b.style.cssText = `width:${s}px;height:${s}px;left:${Math.random() * 100}vw;animation-duration:${10 + Math.random() * 12}s;animation-delay:${-Math.random() * 20}s`;
  $('home').appendChild(b);
}

// ---------- Sheets ----------
document.querySelectorAll('[data-close]').forEach((b) => b.onclick = () => { b.closest('.sheet').hidden = true; });
document.querySelectorAll('.sheet').forEach((s) => s.addEventListener('click', (e) => { if (e.target === s && s.id !== 'blocked' && s.id !== 'breakask' && s.id !== 'setup') s.hidden = true; }));

// ---------- My Style ----------
const STYLE = {
  trail: [['sparkles', '✨', 'Sparkles'], ['rainbow', '🌈', 'Rainbow'], ['hearts', '💖', 'Hearts'], ['bubbles', '🫧', 'Bubbles'], ['stars', '⭐', 'Stars'],
    ['fire', '🔥', 'Fire'], ['snow', '❄️', 'Snow'], ['paws', '🐾', 'Paw prints'], ['candy', '🍬', 'Candy'], ['none', '🚫', 'No trail']],
  tap: [['confetti', '🎊', 'Confetti'], ['hearts', '💖', 'Hearts'], ['stars', '🌟', 'Stars'], ['fireworks', '🎆', 'Fireworks'], ['none', '🚫', 'Nothing']],
  theme: [['purple', '💜', 'Galaxy'], ['ocean', '🌊', 'Ocean'], ['jungle', '🌴', 'Jungle'], ['candy', '🍬', 'Candy'], ['sunset', '🌅', 'Sunset'], ['night', '🌙', 'Night']]
};
const THEMES = { purple: ['#7c5cff', '#9d85ff', '#b7a6ff', '#eaf6ff'], ocean: ['#1f8fe0', '#49a9ef', '#9fd0f7', '#e6f6ff'], jungle: ['#23a05a', '#47bb78', '#9edcb5', '#eafaef'],
  candy: ['#ff4f9a', '#ff7db5', '#ffb3d1', '#fff0f6'], sunset: ['#ff7a2f', '#ff9b5c', '#ffc49e', '#fff3e8'], night: ['#3b2f7a', '#5a4aa6', '#8c80c9', '#e9e6ff'] };
const prefs = Object.assign({ trail: 'sparkles', tap: 'confetti', theme: 'purple' }, store.get('prefs', {}));

function applyStyle() {
  const t = THEMES[prefs.theme] || THEMES.purple, r = document.documentElement.style;
  ['--purple', '--purple2', '--tab', '--sky'].forEach((k, i) => r.setProperty(k, t[i]));
  document.querySelector('meta[name=theme-color]').content = t[0];
  document.querySelectorAll('#stylesheet .choices').forEach((box) =>
    box.querySelectorAll('.choice').forEach((b) => b.classList.toggle('on', prefs[box.dataset.k] === b.dataset.v)));
  store.set('prefs', prefs);
}
document.querySelectorAll('#stylesheet .choices').forEach((box) => {
  const k = box.dataset.k;
  STYLE[k].forEach(([v, icon, label]) => {
    const b = document.createElement('button');
    b.className = 'choice'; b.dataset.v = v; b.innerHTML = `<span>${icon}</span><small>${label}</small>`;
    if (k === 'theme') { b.style.background = THEMES[v][3]; b.style.borderColor = THEMES[v][0]; }
    b.onclick = () => { prefs[k] = v; applyStyle(); b.animate([{ transform: 'scale(1.25) rotate(-8deg)' }, { transform: 'none' }], { duration: 350 }); };
    box.appendChild(b);
  });
});
$('stylebtn').onclick = () => { $('stylesheet').hidden = false; };
applyStyle();

// Finger / mouse trail and tap effects
const EMO = { sparkles: ['✨', '⭐', '💫', '🌟'], hearts: ['💖', '💕', '💗', '❤️'], stars: ['⭐', '🌟'], fire: ['🔥'], snow: ['❄️', '❅', '❆'], paws: ['🐾'], candy: ['🍬', '🍭', '🧁', '🍩'] };
const fxLayer = document.createElement('div');
fxLayer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:200;overflow:hidden';
document.body.appendChild(fxLayer);
const bit = (x, y, css, text) => { const d = document.createElement('div'); d.style.cssText = `position:absolute;left:${x}px;top:${y}px;transform:translate(-50%,-50%);line-height:1;` + css; if (text) d.textContent = text; fxLayer.appendChild(d); return d; };
const anim = (d, f, ms) => { d.animate(f, { duration: ms, easing: 'ease-out', fill: 'forwards' }).onfinish = () => d.remove(); };
let lastTrail = 0, hue = 0;
addEventListener('pointermove', (e) => {
  if (prefs.trail === 'none') return;
  const now = performance.now(); if (now - lastTrail < 35) return; lastTrail = now;
  const x = e.clientX, y = e.clientY;
  if (prefs.trail === 'rainbow') { hue = (hue + 28) % 360; anim(bit(x, y, `width:14px;height:14px;border-radius:50%;background:hsl(${hue},90%,60%)`), [{ opacity: 1 }, { transform: 'translate(-50%,-50%) scale(.1)', opacity: 0 }], 700); }
  else if (prefs.trail === 'bubbles') { const s = 8 + Math.random() * 14; anim(bit(x, y, `width:${s}px;height:${s}px;border-radius:50%;border:2px solid #3db8ffcc;background:#bfe8ff55`), [{ opacity: 1 }, { transform: `translate(-50%,-${250 + Math.random() * 200}%)`, opacity: 0 }], 1100); }
  else { const fall = prefs.trail === 'snow' ? 60 : prefs.trail === 'fire' ? -40 : 30; anim(bit(x, y, `font-size:${16 + Math.random() * 10}px`, pick(EMO[prefs.trail] || EMO.sparkles)), [{ opacity: 1 }, { transform: `translate(-50%,${fall}px) scale(.3) rotate(${Math.random() * 180 - 90}deg)`, opacity: 0 }], 800); }
}, { passive: true });
addEventListener('pointerdown', (e) => {
  if (prefs.tap === 'none') return;
  const x = e.clientX, y = e.clientY, n = prefs.tap === 'fireworks' ? 24 : 14;
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * 2 * i) / n, v = 45 + Math.random() * 55;
    const d = prefs.tap === 'hearts' ? bit(x, y, 'font-size:18px', pick(EMO.hearts)) : prefs.tap === 'stars' ? bit(x, y, 'font-size:18px', pick(EMO.stars))
      : prefs.tap === 'fireworks' ? bit(x, y, `width:6px;height:6px;border-radius:50%;background:${pick(COLS)};box-shadow:0 0 8px ${pick(COLS)}`)
      : bit(x, y, `width:8px;height:8px;border-radius:2px;background:${pick(COLS)}`);
    anim(d, [{ opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * v}px), calc(-50% + ${Math.sin(a) * v + (prefs.tap === 'fireworks' ? 0 : 40)}px)) rotate(${Math.random() * 360}deg)`, opacity: 0 }], 700 + Math.random() * 300);
  }
}, { passive: true });

// ---------- Parents ----------
async function hashPin(pin) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('immani:' + pin));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
let parentOk = false;
// First visit: an adult question and a new PIN come before everything else, so a child can't choose the PIN.
let setupAnswer = 0;
function newSetupQuestion() {
  const a = 12 + Math.floor(Math.random() * 8), b = 6 + Math.floor(Math.random() * 4);
  setupAnswer = a * b; $('setupq').textContent = `For grown-ups: what is ${a} × ${b}?`; $('setupsum').value = '';
}
function showSetup() { newSetupQuestion(); $('setuperr').textContent = ''; $('setup').hidden = false; }
$('setupform').onsubmit = async (e) => {
  e.preventDefault();
  const pin = $('setuppin').value.trim(), fail = (m) => { $('setuperr').textContent = m; };
  if (Number($('setupsum').value) !== setupAnswer) { newSetupQuestion(); return fail('Not quite. Ask a grown-up to help.'); }
  if (!/^\d{4,12}$/.test(pin)) return fail('The PIN must be 4 to 12 digits.');
  if (pin !== $('setuppin2').value.trim()) return fail("The two PINs don't match.");
  parent.pinHash = await hashPin(pin); saveParent();
  $('setuppin').value = $('setuppin2').value = ''; $('setup').hidden = true;
};
if (!parent.pinHash) showSetup();
$('parentbtn').onclick = () => {
  if (!parent.pinHash) return showSetup();
  parentOk = false;
  $('pinview').hidden = false; $('parentview').hidden = true; $('pin').value = ''; $('pinerr').textContent = '';
  $('pinmsg').textContent = 'Enter your parent PIN.';
  $('parents').hidden = false;
};
async function unlockParent() {
  const pin = $('pin').value.trim();
  if (pin.length < 4) { $('pinerr').textContent = 'PIN must be at least 4 digits.'; return; }
  const h = await hashPin(pin);
  if (h !== parent.pinHash) { $('pinerr').textContent = 'Wrong PIN.'; $('pin').value = ''; return; }
  parentOk = true;
  $('blockedsites').value = parent.blocked.join('\n'); $('allowedsites').value = parent.allowed.join('\n'); $('newpin').value = ''; $('psaved').textContent = '';
  document.querySelectorAll('[data-engine]').forEach((b) => b.classList.toggle('on', b.dataset.engine === parent.engine));
  const h2 = store.get('history', []);
  $('hist').innerHTML = h2.length ? '' : 'Nothing yet.';
  h2.slice(0, 50).forEach((x) => { const d = document.createElement('div'); d.textContent = new Date(x.at).toLocaleString() + ' — ' + x.s; $('hist').appendChild(d); });
  updateLockStatus();
  $('pinview').hidden = true; $('parentview').hidden = false;
}
$('pinok').onclick = unlockParent;
$('pin').addEventListener('keydown', (e) => e.key === 'Enter' && unlockParent());
document.querySelectorAll('[data-engine]').forEach((b) => b.onclick = () => {
  if (!parentOk) return; parent.engine = b.dataset.engine; saveParent();
  document.querySelectorAll('[data-engine]').forEach((x) => x.classList.toggle('on', x === b));
});
$('psave').onclick = async () => {
  if (!parentOk) return;
  const lines = (id) => $(id).value.split(/\s+/).map(cleanHost).filter(Boolean);
  const np = $('newpin').value.trim();
  if (np && np.length < 4) { $('psaved').textContent = 'New PIN too short.'; return; }
  parent.blocked = lines('blockedsites'); parent.allowed = lines('allowedsites');
  if (np) parent.pinHash = await hashPin(np);
  saveParent(); $('psaved').textContent = 'Saved ✔';
};

// ---------- Break time (lock) ----------
let lockTick = null;
const manualLock = () => (parent.lock === -1 || parent.lock > Date.now() ? parent.lock : 0);
// If it's night-mode time right now, returns when night mode ends (ms); otherwise 0.
function nightEndsAt(n, now = new Date()) {
  if (!n || !n.on) return 0;
  const [sh, sm] = n.start.split(':').map(Number), [eh, em] = n.end.split(':').map(Number);
  const mins = now.getHours() * 60 + now.getMinutes(), s = sh * 60 + sm, e = eh * 60 + em;
  if (s === e) return 0;
  if (!(s < e ? mins >= s && mins < e : mins >= s || mins < e)) return 0;
  const end = new Date(now); end.setHours(eh, em, 0, 0);
  if (end <= now) end.setDate(end.getDate() + 1);
  return end.getTime();
}
function lockState() {
  const m = manualLock(); if (m) return { until: m, night: false };
  const ne = nightEndsAt(parent.night);
  return ne && parent.nightSkip < ne ? { until: ne, night: true } : { until: 0, night: false };
}
const lockedNow = () => lockState().until !== 0;
const timeText = (ms) => new Date(ms).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
function updateLockStatus() {
  const st = lockState();
  $('lockstatus').textContent = !st.until ? 'Lock Immani Kids for a break:' : st.night ? `Night mode until ${timeText(st.until)}.`
    : st.until === -1 ? 'Locked until you unlock it.' : `Locked until ${timeText(st.until)}.`;
}
function renderLock() {
  if (!manualLock() && parent.lock) { parent.lock = 0; saveParent(); }
  const st = lockState(), on = st.until !== 0;
  const was = !$('lockscreen').hidden;
  $('lockscreen').hidden = !on;
  $('lockscreen').classList.toggle('night', st.night);
  $('locktitle').textContent = st.night ? 'Night night! 🌙' : 'Break time! 😴';
  $('lockmsg').textContent = st.night ? 'Immani Kids is sleeping. Time for bed. Sweet dreams! 💤' : 'Time to play, read a book or go outside! 🌳⚽📚';
  clearInterval(lockTick); lockTick = null;
  if (on) {
    document.querySelectorAll('.sheet:not(#setup)').forEach((s) => { s.hidden = true; });
    if (!was) { $('lockpinrow').hidden = true; $('lockgrown').hidden = false; }
    const tick = () => {
      const t = lockState();
      if (!t.until) return renderLock();
      if (t.until === -1) { $('lockcount').textContent = 'Until a grown-up unlocks it 🔐'; return; }
      if (t.night) { $('lockcount').textContent = `Wakes up at ${timeText(t.until)} ☀️`; return; }
      const s = Math.ceil((t.until - Date.now()) / 1000), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
      $('lockcount').textContent = `Back in ${h ? h + ':' + String(m).padStart(2, '0') : m}:${String(s % 60).padStart(2, '0')} · at ${timeText(t.until)} ⏰`;
    };
    tick(); lockTick = setInterval(tick, 1000);
  } else if (was) confetti(innerWidth / 2, innerHeight / 2, 90);
  updateLockStatus();
}
setInterval(() => { if (lockedNow() === $('lockscreen').hidden) renderLock(); }, 15000); // night mode starting / ending

// Night mode settings (parent panel)
$('parentbtn').addEventListener('click', () => {
  $('nighton').checked = !!parent.night.on; $('nightstart').value = parent.night.start; $('nightend').value = parent.night.end; $('nightsaved').textContent = '';
});
$('nightsave').onclick = () => {
  if (!parentOk) return;
  const n = { on: $('nighton').checked, start: $('nightstart').value, end: $('nightend').value };
  if (!n.start || !n.end || n.start === n.end) { $('nightsaved').textContent = 'Pick two different times.'; return; }
  parent.night = n; parent.nightSkip = 0; saveParent();
  $('nightsaved').textContent = n.on ? `Saved ✔ Sleeps ${n.start}–${n.end}` : 'Saved ✔ Night mode is off';
  renderLock();
};
function startBreak(until) { if (!parentOk) return; parent.lock = until; saveParent(); renderLock(); }
document.querySelectorAll('[data-min]').forEach((b) => b.onclick = () => { const m = +b.dataset.min; startBreak(m === -1 ? -1 : Date.now() + m * 60000); });
$('locktimebtn').onclick = () => {
  const v = $('locktime').value; if (!v) { $('lockerr').textContent = 'Pick a time first.'; return; }
  const [h, m] = v.split(':').map(Number), d = new Date(); d.setHours(h, m, 0, 0);
  if (d <= Date.now()) d.setDate(d.getDate() + 1);
  $('lockerr').textContent = ''; startBreak(d.getTime());
};
$('lockgrown').onclick = () => { $('lockgrown').hidden = true; $('lockpinrow').hidden = false; $('lockpinerr').textContent = ''; $('lockpin').value = ''; $('lockpin').focus(); };
async function openWithPin() {
  if ((await hashPin($('lockpin').value.trim())) !== parent.pinHash) { $('lockpinerr').textContent = 'Wrong PIN.'; $('lockpin').value = ''; return; }
  parent.lock = 0;
  const ne = nightEndsAt(parent.night);
  if (ne) parent.nightSkip = ne; // unlocked for the rest of tonight only
  saveParent(); renderLock();
}
$('lockpinok').onclick = openWithPin;
$('lockpin').addEventListener('keydown', (e) => e.key === 'Enter' && openWithPin());
document.addEventListener('visibilitychange', () => { if (!document.hidden) { parent = store.get('parent', parent); renderLock(); } });
renderLock();

// ---------- "Need a break?" reminder ----------
// Every N minutes (parents choose N, or turn it off) Bloop asks if they need a break.
// Yes → ImmaniVerse. No → back to the site they were on (or stay here).
const IMMANIVERSE = 'https://immanuelmayne.github.io/ImmaniVerse/';
if (parent.breakEvery === undefined) { parent.breakEvery = 30; saveParent(); }
if (Date.now() - store.get('breakFrom', 0) > 3 * 3600000) store.set('breakFrom', Date.now()); // new session after a long gap
let cameBack = false;
function breakCheck() {
  const every = parent.breakEvery;
  if (!every || document.hidden || lockedNow() || !$('breakask').hidden) return;
  if (document.querySelector('.sheet:not([hidden]):not(#breakask)')) return; // a panel is open
  if (Date.now() - store.get('breakFrom', Date.now()) < every * 60000) return;
  $('breakmsg').textContent = `You've been exploring for ${every} minutes! How about a break?`;
  $('breakno').textContent = cameBack && store.get('lastSite', '') ? 'No, take me back 👍' : 'No, keep going 👍';
  $('breakask').hidden = false;
  setTimeout(() => say($('breakbloop'), pick(['Stretch time! 🙆', 'Wiggle your toes! 🦶', 'Drink some water! 💧', 'Blink blink! 👀'])), 500);
}
const closeBreak = () => { $('breakask').hidden = true; store.set('breakFrom', Date.now()); };
$('breakbloop').innerHTML = Characters.bloop;
$('breakyes').onclick = (e) => { confetti(e.clientX, e.clientY, 70); closeBreak(); setTimeout(() => { location.href = IMMANIVERSE; }, 400); };
$('breakno').onclick = () => {
  const back = cameBack && store.get('lastSite', '');
  closeBreak(); cameBack = false;
  if (back) location.href = back; // back to the site they were on
};
document.addEventListener('visibilitychange', () => { if (!document.hidden) { cameBack = true; parent = store.get('parent', parent); setTimeout(breakCheck, 300); } });
addEventListener('pageshow', (e) => { if (e.persisted) { cameBack = true; setTimeout(breakCheck, 300); } });
$('home').addEventListener('pointerdown', () => { cameBack = false; }); // they're using Immani Kids itself now
setInterval(breakCheck, 10000);

$('parentbtn').addEventListener('click', () => {
  $('remindon').checked = parent.breakEvery > 0;
  if (parent.breakEvery > 0) $('remindevery').value = String(parent.breakEvery);
  $('remindsaved').textContent = '';
});
$('remindsave').onclick = () => {
  if (!parentOk) return;
  parent.breakEvery = $('remindon').checked ? +$('remindevery').value : 0; saveParent();
  store.set('breakFrom', Date.now());
  $('remindsaved').textContent = parent.breakEvery ? `Saved ✔ every ${parent.breakEvery} min` : 'Saved ✔ reminder is off';
};

// ---------- Works offline + installable ----------
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
