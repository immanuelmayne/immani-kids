// Immani Kids cartoon cast — original characters drawn in SVG.
const Characters = {
  bloop: `<svg viewBox="0 0 120 150" class="bloop">
    <g class="antenna"><line x1="60" y1="8" x2="60" y2="26" stroke="#2b2350" stroke-width="4" stroke-linecap="round"/><circle class="bulb" cx="60" cy="8" r="7" fill="#ff6fae"/></g>
    <rect x="18" y="24" width="84" height="64" rx="26" fill="#4fb3ff" stroke="#2b2350" stroke-width="4"/>
    <rect x="28" y="34" width="64" height="44" rx="18" fill="#dff3ff"/>
    <g class="eyes"><circle cx="46" cy="54" r="8" fill="#2b2350"/><circle cx="74" cy="54" r="8" fill="#2b2350"/><circle cx="49" cy="51" r="3" fill="#fff"/><circle cx="77" cy="51" r="3" fill="#fff"/></g>
    <circle cx="36" cy="66" r="5" fill="#ffb3d1"/><circle cx="84" cy="66" r="5" fill="#ffb3d1"/>
    <path d="M50 66 Q60 76 70 66" stroke="#2b2350" stroke-width="4" fill="none" stroke-linecap="round"/>
    <rect x="34" y="90" width="52" height="40" rx="14" fill="#4fb3ff" stroke="#2b2350" stroke-width="4"/>
    <path class="heart" d="M60 120 l-10-10 a6 6 0 0 1 10-8 a6 6 0 0 1 10 8z" fill="#ff6fae"/>
    <path d="M36 100 q-16 4 -18 20" stroke="#2b2350" stroke-width="8" fill="none" stroke-linecap="round"/>
    <g class="wave"><path d="M84 100 q16 -6 20 -26" stroke="#2b2350" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="104" cy="72" r="8" fill="#ffc23d" stroke="#2b2350" stroke-width="3"/></g>
    <rect x="42" y="130" width="12" height="14" rx="5" fill="#2b2350"/><rect x="66" y="130" width="12" height="14" rx="5" fill="#2b2350"/>
  </svg>`,
  twinkle: `<svg viewBox="0 0 100 100" class="twinkle">
    <path d="M50 4 L62 36 L96 38 L69 59 L79 93 L50 73 L21 93 L31 59 L4 38 L38 36 Z" fill="#ffc23d" stroke="#2b2350" stroke-width="4" stroke-linejoin="round"/>
    <g class="eyes"><circle cx="41" cy="48" r="5" fill="#2b2350"/><circle cx="59" cy="48" r="5" fill="#2b2350"/></g>
    <path d="M42 60 Q50 67 58 60" stroke="#2b2350" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <circle cx="33" cy="58" r="4" fill="#ff9a4d"/><circle cx="67" cy="58" r="4" fill="#ff9a4d"/>
  </svg>`,
  mochi: `<svg viewBox="0 0 140 110" class="mochi">
    <path class="ear l" d="M28 46 L34 6 L62 30 Z" fill="#ff9cc8" stroke="#2b2350" stroke-width="4" stroke-linejoin="round"/>
    <path class="ear r" d="M112 46 L106 6 L78 30 Z" fill="#ff9cc8" stroke="#2b2350" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="70" cy="74" rx="56" ry="46" fill="#ffb3d1" stroke="#2b2350" stroke-width="4"/>
    <g class="eyes"><ellipse cx="50" cy="66" rx="7" ry="9" fill="#2b2350"/><ellipse cx="90" cy="66" rx="7" ry="9" fill="#2b2350"/><circle cx="52" cy="62" r="3" fill="#fff"/><circle cx="92" cy="62" r="3" fill="#fff"/></g>
    <path d="M62 80 Q66 86 70 80 Q74 86 78 80" stroke="#2b2350" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M70 76 l-4 -4 h8z" fill="#2b2350"/>
    <path d="M20 76 h-16 M22 84 h-16 M120 76 h16 M118 84 h16" stroke="#2b2350" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="28" y="96" width="24" height="18" rx="9" fill="#fff" stroke="#2b2350" stroke-width="4"/><rect x="88" y="96" width="24" height="18" rx="9" fill="#fff" stroke="#2b2350" stroke-width="4"/>
  </svg>`,
  zoomy: `<svg viewBox="0 0 160 80" class="zoomy">
    <g class="flame"><path d="M30 40 L2 28 L12 40 L2 52 Z" fill="#ff9a4d"/><path d="M30 40 L12 33 L18 40 L12 47 Z" fill="#ffe04d"/></g>
    <path d="M30 24 H110 Q150 26 156 40 Q150 54 110 56 H30 Z" fill="#fff" stroke="#2b2350" stroke-width="4" stroke-linejoin="round"/>
    <path d="M46 24 L32 6 H58 L72 24 Z M46 56 L32 74 H58 L72 56 Z" fill="#ff6fae" stroke="#2b2350" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="112" cy="40" r="11" fill="#4fb3ff" stroke="#2b2350" stroke-width="4"/>
    <circle cx="86" cy="36" r="4" fill="#2b2350"/><path d="M80 46 Q86 51 92 46" stroke="#2b2350" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`,
  hoot: `<svg viewBox="0 0 160 175" class="hoot">
    <g class="owlhead">
      <path d="M22 40 L30 6 L50 30 M118 40 L110 6 L90 30" fill="#8f73ff" stroke="#2b2350" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="70" cy="62" rx="54" ry="44" fill="#8f73ff" stroke="#2b2350" stroke-width="4"/>
      <circle cx="48" cy="58" r="20" fill="#fff" stroke="#2b2350" stroke-width="4"/><circle cx="92" cy="58" r="20" fill="#fff" stroke="#2b2350" stroke-width="4"/>
      <g class="eyes"><circle cx="50" cy="60" r="9" fill="#2b2350"/><circle cx="94" cy="60" r="9" fill="#2b2350"/><circle cx="53" cy="56" r="3" fill="#fff"/><circle cx="97" cy="56" r="3" fill="#fff"/></g>
      <path d="M62 78 L70 92 L78 78 Z" fill="#ffc23d" stroke="#2b2350" stroke-width="3" stroke-linejoin="round"/>
    </g>
    <ellipse cx="70" cy="132" rx="44" ry="34" fill="#8f73ff" stroke="#2b2350" stroke-width="4"/>
    <ellipse cx="70" cy="138" rx="26" ry="22" fill="#d9ceff"/>
    <g class="sign"><line x1="124" y1="96" x2="124" y2="160" stroke="#2b2350" stroke-width="5" stroke-linecap="round"/>
      <path d="M110 70 h28 l10 10 v28 l-10 10 h-28 l-10 -10 v-28z" fill="#ff5a5f" stroke="#2b2350" stroke-width="4" transform="translate(-0,-6)"/>
      <text x="124" y="99" font-size="13" font-weight="900" fill="#fff" text-anchor="middle" font-family="Segoe UI">STOP</text></g>
    <path d="M56 164 v6 M64 164 v6 M76 164 v6 M84 164 v6" stroke="#ffc23d" stroke-width="5" stroke-linecap="round"/>
  </svg>`
};

const JOKES = [
  'Why did the robot go on vacation? To recharge its batteries! 🔋',
  'What do you call a sleeping dinosaur? A dino-snore! 🦖',
  'Why did the math book look sad? It had too many problems! 📘',
  'What do you call a bear with no teeth? A gummy bear! 🐻',
  'Why can\'t you trust atoms? They make up everything! ⚛️',
  'What did the ocean say to the beach? Nothing, it just waved! 🌊',
  'Why did the cookie go to the doctor? It felt crummy! 🍪',
  'What do you call a fish with no eyes? A fsh! 🐟',
  'How does the moon cut its hair? Eclipse it! 🌙',
  'Why did the computer go to art school? To learn to draw a better byte! 🎨'
];
const FACTS = [
  'Octopuses have three hearts! 🐙', 'Honey never goes bad! 🍯', 'A day on Venus is longer than its year! 🪐',
  'Bananas are berries, but strawberries aren\'t! 🍌', 'Sea otters hold hands while they sleep! 🦦',
  'A group of flamingos is called a flamboyance! 🦩', 'Your heart beats about 100,000 times a day! ❤️',
  'Butterflies taste with their feet! 🦋', 'There are more stars in space than grains of sand on Earth! ✨'
];
const pick = (a) => a[Math.floor(Math.random() * a.length)];

// ----- Effects -----
const COLORS = ['#ff6fae', '#ffc23d', '#4fd18b', '#3db8ff', '#7c5cff', '#ff9a4d'];
function confetti(x = innerWidth / 2, y = innerHeight / 2, n = 60) {
  for (let i = 0; i < n; i++) {
    const c = document.createElement('div');
    c.className = 'confetti';
    c.style.cssText = `left:${x}px;top:${y}px;background:${pick(COLORS)};border-radius:${Math.random() < .5 ? '50%' : '2px'}`;
    document.body.appendChild(c);
    const a = Math.random() * Math.PI * 2, v = 120 + Math.random() * 260;
    c.animate([
      { transform: 'translate(0,0) rotate(0)', opacity: 1 },
      { transform: `translate(${Math.cos(a) * v}px,${Math.sin(a) * v + 260}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
    ], { duration: 1200 + Math.random() * 800, easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = () => c.remove();
  }
}
let lastSparkle = 0;
function sparkleTrail(e) {
  const now = performance.now(); if (now - lastSparkle < 45) return; lastSparkle = now;
  const s = document.createElement('div');
  s.className = 'sparkle'; s.textContent = pick(['✨', '⭐', '💫', '🌟']);
  s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
  document.body.appendChild(s);
  s.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: 'translate(-50%,40%) scale(.2) rotate(90deg)', opacity: 0 }], { duration: 700 }).onfinish = () => s.remove();
}
function say(el, text, ms = 4200) {
  let b = el.querySelector('.bubble');
  if (!b) { b = document.createElement('div'); b.className = 'bubble'; el.appendChild(b); }
  b.textContent = text; b.classList.remove('show'); void b.offsetWidth; b.classList.add('show');
  clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('show'), ms);
}
function hop(el) { el.classList.remove("hop"); void el.offsetWidth; el.classList.add("hop"); el.addEventListener("animationend", (e) => e.target === el && el.classList.remove("hop")); }
