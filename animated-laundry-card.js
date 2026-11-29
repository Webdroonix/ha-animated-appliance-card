/*
 * Animated Laundry Card – animowana karta pralki i suszarki dla Home Assistant
 * https://github.com/Webdroonix/ha-animated-laundry-card  (MIT)
 *
 * Rysunki są generowane w przeglądarce (SVG + SMIL): typ urządzenia (od przodu / od góry EU / od góry US),
 * styl (kolory i układ typowe dla marek – bez logo) i etap (pranie, para, płukanie, wirowanie, suszenie...).
 * Obrazek zmienia się tylko przy zmianie etapu, więc animacja nie zaczyna się od nowa przy każdej aktualizacji.
 */
const ALC_VERSION = "2.0.0";

/* ============================== TEKSTY ============================== */
const ALC_T = {
  pl: {
    washer: "Pralka", dryer: "Suszarka",
    off: "Wyłączona", idle: "Gotowa", fill: "Nabiera wody", wash: "Pierze", prewash: "Pranie wstępne", soak: "Namacza",
    heat: "Grzeje wodę", steam: "Para", rinse: "Płucze", drain: "Odpompowuje", spin: "Wiruje",
    dry: "Suszy", cool: "Chłodzi", anticrease: "Antygniecenie", done: "Gotowe ✓", pause: "Pauza", door: "Drzwi otwarte",
    error: "Błąd", unavailable: "Niedostępna",
    d_fill: "WODA", d_wash: "PRANIE", d_prewash: "WSTĘPNE", d_soak: "NAMACZ.", d_heat: "GRZANIE", d_steam: "PARA",
    d_rinse: "PŁUKANIE", d_drain: "POMPA", d_spin: "WIROWANIE", d_dry: "SUSZENIE", d_cool: "CHŁODZ.",
    d_anticrease: "ANTYGNIEC.", d_done: "KONIEC", d_done_dryer: "SUCHE", d_pause: "PAUZA", d_door: "OTWARTA", d_error: "BŁĄD",
    s_wash: "Pranie", s_rinse: "Płukanie", s_spin: "Wirowanie", s_dry: "Suszenie", s_cool: "Chłodzenie", s_anticrease: "Antygniecenie",
    end_at: "koniec ok.", rpm: "obr.", cold: "zimna", take_out: "Wyjmij pranie 👕", idle_hint: "Wybierz program i naciśnij Start",
    off_hint: "Urządzenie jest wyłączone", program: "Program", steam_on: "z parą", cycle: "Cykl",
  },
  en: {
    washer: "Washer", dryer: "Dryer",
    off: "Off", idle: "Ready", fill: "Filling", wash: "Washing", prewash: "Pre-wash", soak: "Soaking",
    heat: "Heating", steam: "Steam", rinse: "Rinsing", drain: "Draining", spin: "Spinning",
    dry: "Drying", cool: "Cooling", anticrease: "Anti-crease", done: "Done ✓", pause: "Paused", door: "Door open",
    error: "Error", unavailable: "Unavailable",
    d_fill: "FILL", d_wash: "WASH", d_prewash: "PREWASH", d_soak: "SOAK", d_heat: "HEAT", d_steam: "STEAM",
    d_rinse: "RINSE", d_drain: "DRAIN", d_spin: "SPIN", d_dry: "DRYING", d_cool: "COOL",
    d_anticrease: "ANTICREASE", d_done: "END", d_done_dryer: "DRY", d_pause: "PAUSE", d_door: "OPEN", d_error: "ERROR",
    s_wash: "Wash", s_rinse: "Rinse", s_spin: "Spin", s_dry: "Dry", s_cool: "Cool down", s_anticrease: "Anti-crease",
    end_at: "ends ~", rpm: "rpm", cold: "cold", take_out: "Take the laundry out 👕", idle_hint: "Pick a program and press Start",
    off_hint: "The appliance is off", program: "Program", steam_on: "with steam", cycle: "Cycle",
  },
  de: {
    washer: "Waschmaschine", dryer: "Trockner",
    off: "Aus", idle: "Bereit", fill: "Wasserzulauf", wash: "Wäscht", prewash: "Vorwäsche", soak: "Einweichen",
    heat: "Heizt", steam: "Dampf", rinse: "Spült", drain: "Pumpt ab", spin: "Schleudert",
    dry: "Trocknet", cool: "Kühlt ab", anticrease: "Knitterschutz", done: "Fertig ✓", pause: "Pause", door: "Tür offen",
    error: "Fehler", unavailable: "Nicht verfügbar",
    d_fill: "WASSER", d_wash: "WASCHEN", d_prewash: "VORWÄSCHE", d_soak: "EINWEICH.", d_heat: "HEIZEN", d_steam: "DAMPF",
    d_rinse: "SPÜLEN", d_drain: "ABPUMPEN", d_spin: "SCHLEUDERN", d_dry: "TROCKNEN", d_cool: "KÜHLEN",
    d_anticrease: "KNITTERS.", d_done: "ENDE", d_done_dryer: "TROCKEN", d_pause: "PAUSE", d_door: "OFFEN", d_error: "FEHLER",
    s_wash: "Waschen", s_rinse: "Spülen", s_spin: "Schleudern", s_dry: "Trocknen", s_cool: "Abkühlen", s_anticrease: "Knitterschutz",
    end_at: "Ende ca.", rpm: "U/min", cold: "kalt", take_out: "Wäsche herausnehmen 👕", idle_hint: "Programm wählen und Start drücken",
    off_hint: "Gerät ist ausgeschaltet", program: "Programm", steam_on: "mit Dampf", cycle: "Zyklus",
  },
};

const ALC_ACCENT = {
  off: "#78909c", idle: "#81c784", fill: "#4fc3f7", wash: "#4fc3f7", prewash: "#4fc3f7", soak: "#4dd0e1", heat: "#ff8a65",
  steam: "#e0e0e0", rinse: "#80deea", drain: "#64b5f6", spin: "#b388ff", dry: "#ffb74d", cool: "#90caf9",
  anticrease: "#90caf9", done: "#81c784", pause: "#ffb300", door: "#90a4ae", error: "#e57373", unavailable: "#78909c",
};

/* ============================== STYLE (kolory/układ typowe dla marek, bez logo) ============================== */
const _W = { body: "#f5f7fa", body2: "#cfd8dc", panel: "#e3e8ec", line: "#b0bec5", ring: "#b0bec5", ring2: "#eceff1",
  glass1: "#37474f", glass2: "#11181c", disp: "#1c262b", dial: "#b0bec5", dialEdge: "#90a4ae", dialCenter: null,
  dialPos: "right", feet: "#90a4ae", handle: "#90a4ae", chrome: false, strip: null, door: "round" };
const ALC_STYLES = {
  classic: { ..._W },
  white: { ..._W },
  black: { ..._W, body: "#3b4045", body2: "#1d2125", panel: "#2c3135", line: "#555c63", ring: "#1b1e21", ring2: "#4a5056",
    glass1: "#2b3238", glass2: "#08090b", disp: "#0b0d0f", dial: "#5f676f", dialEdge: "#8a939b", dialPos: "left", feet: "#222", handle: "#555" },
  silver: { ..._W, body: "#e3e7ea", body2: "#9aa4ab", panel: "#cfd5d9", line: "#9aa4ab", ring: "#8f989f", ring2: "#d6dbde", dialPos: "left", chrome: true },
  graphite: { ..._W, body: "#5b6167", body2: "#33383c", panel: "#4a5055", line: "#6f777e", ring: "#2a2e31", ring2: "#70787f",
    glass1: "#2d3439", glass2: "#0a0c0e", disp: "#0b0d0f", dial: "#8d969d", dialEdge: "#aab2b8", dialPos: "left", feet: "#2a2e31", handle: "#777" },
  electrolux: { ..._W, panel: "#f1f3f5", strip: "#9aa3aa", ring: "#3d4247", ring2: "#c7ccd0", glass1: "#3a434a", glass2: "#0d1013",
    dial: "#dfe3e6", dialEdge: "#8d959c", dialCenter: "#3d4247", dialPos: "left", disp: "#0d0f11" },
  aeg: { ..._W, panel: "#eef0f2", strip: "#b9c0c5", ring: "#c4cacf", ring2: "#2f3438", glass1: "#323a40", glass2: "#0a0c0e",
    dial: "#e4e7ea", dialEdge: "#7f878e", dialCenter: "#c4cacf", dialPos: "left", chrome: true, disp: "#0a0a0a" },
  bosch: { ..._W, ring: "#dfe3e6", ring2: "#f7f8f9", glass1: "#46596a", glass2: "#16202a", dial: "#e9ecee", dialEdge: "#9aa3aa",
    dialCenter: "#c9ced2", dialPos: "left", chrome: true, disp: "#151a1f" },
  siemens: { ..._W, ring: "#5f666c", ring2: "#c9ced2", glass1: "#3a434a", glass2: "#0b0d10", dial: "#d4d9dc", dialEdge: "#6f777e",
    dialCenter: "#5f666c", dialPos: "left", disp: "#0b0d10", strip: "#5f666c" },
  samsung: { ..._W, ring: "#2b2f33", ring2: "#9aa2a8", glass1: "#2f363c", glass2: "#06080a", dial: "#cfd4d8", dialEdge: "#80888f",
    dialCenter: "#2b2f33", dialPos: "left", disp: "#0b0d10" },
  samsung_black: { ...{}, ...null },
  lg: { ..._W, ring: "#1e2124", ring2: "#b4bbc1", glass1: "#262c31", glass2: "#050607", dial: "#d6dadd", dialEdge: "#7d858c",
    dialCenter: "#1e2124", dialPos: "left", disp: "#08090b" },
  lg_black: null,
  miele: { ..._W, body: "#f4f2ed", body2: "#d3d0c8", panel: "#ebe8e1", strip: "#b8bcc0", ring: "#c6cbce", ring2: "#eef0f1",
    glass1: "#3c464e", glass2: "#0e1215", dial: "#d9dde0", dialEdge: "#9aa2a8", dialCenter: "#eef0f1", dialPos: "left", chrome: true, disp: "#101315" },
  whirlpool: { ..._W, ring: "#aeb6bc", ring2: "#e6e9eb", dial: "#cfd5d9", dialEdge: "#8a939a", dialPos: "left", chrome: true },
  beko: { ..._W, ring: "#6c747a", ring2: "#d8dcdf", dial: "#d1d6da", dialEdge: "#7b838a", dialCenter: "#6c747a", dialPos: "left", disp: "#0f1418" },
  hisense: { ..._W, ring: "#25282b", ring2: "#a9b0b6", glass1: "#2c3338", glass2: "#07090a", dial: "#d3d8db", dialEdge: "#7a8289",
    dialCenter: "#25282b", dialPos: "left", disp: "#0a0c0e" },
  gorenje: { ..._W, ring: "#4b5157", ring2: "#c3c9cd", dial: "#d0d5d9", dialEdge: "#7f878e", dialCenter: "#4b5157", dialPos: "right" },
  haier: { ..._W, body: "#6a7076", body2: "#41464b", panel: "#585e63", line: "#7b8389", ring: "#2a2e31", ring2: "#8d959c",
    glass1: "#2a3136", glass2: "#07090a", disp: "#090b0c", dial: "#9aa2a8", dialEdge: "#bfc6cb", dialPos: "right", feet: "#2a2e31", handle: "#888" },
  candy: { ..._W, ring: "#c9d1d6", ring2: "#f3f5f6", dial: "#e2e6e9", dialEdge: "#90a4ae", dialPos: "left", disp: "#13202b" },
  indesit: { ..._W, ring: "#b8c0c5", ring2: "#eef1f2", dialPos: "right" },
  amica: { ..._W, ring: "#3a3f44", ring2: "#c0c6cb", dialPos: "left", dialCenter: "#3a3f44" },
  maytag: { ..._W, panel: "#2d3236", line: "#4a5055", dial: "#c3c9ce", dialEdge: "#e3e7ea", disp: "#0b0d0f", dialPos: "both" },
  whirlpool_us: { ..._W, panel: "#e9ecee", dial: "#c9cfd3", dialEdge: "#8a939a", dialPos: "both" },
  ge: { ..._W, body: "#7a8187", body2: "#4c5257", panel: "#3c4247", line: "#5b6267", ring: "#3a3f44", ring2: "#9aa2a8",
    dial: "#b8c0c5", dialEdge: "#dde2e5", disp: "#0b0d0f", dialPos: "both", feet: "#333", handle: "#999" },
};
ALC_STYLES.samsung_black = { ...ALC_STYLES.black, ring: "#15181a", ring2: "#7c858c", dialCenter: "#15181a" };
ALC_STYLES.lg_black = { ...ALC_STYLES.black, body: "#2f3337", ring: "#0f1113", ring2: "#9aa2a8", dialCenter: "#0f1113" };
const ALC_DEFAULT_MODEL = { maytag: "top_us", whirlpool_us: "top_us", ge: "top_us" };

/* ============================== POMOCNICZE SVG ============================== */
const CLOTH = [["#ef5350", "M-12 2 q10 -14 22 -4 q8 8 -4 16 q-12 6 -18 -12z"], ["#ffee58", "M-10 -6 q14 -8 22 4 q4 12 -8 14 q-16 2 -14 -18z"],
  ["#66bb6a", "M-12 -4 q16 -4 22 6 q4 10 -12 10 q-14 -2 -10 -16z"], ["#ab47bc", "M-10 -6 q10 -10 20 -2 q6 8 -6 14 q-12 4 -14 -12z"],
  ["#42a5f5", "M-11 -3 q12 -9 21 1 q5 9 -9 12 q-13 2 -12 -13z"]];
const SPL = ".45 0 .55 1";
const f1 = (x) => (Math.round(x * 10) / 10).toString();
const f2 = (x) => x.toFixed(2);
const sm = (f) => f * f * (3 - 2 * f);

/** Profil ruchu: odcinki [czas s, prędkość start, prędkość koniec] (obr/s, znak = kierunek) → kąty co 0.1 s. */
function profile(segs, step = 0.1) {
  const ang = [0], vel = [0];
  let a = 0, T = 0;
  for (const [d, v0, v1] of segs) {
    T += d;
    const n = Math.max(1, Math.round(d / step));
    for (let i = 0; i < n; i++) {
      const va = v0 + (v1 - v0) * sm(i / n), vb = v0 + (v1 - v0) * sm((i + 1) / n);
      a += ((va + vb) / 2) * step * 360;
      ang.push(a); vel.push(vb);
    }
  }
  return { ang, vel, T };
}
const rotA = (ang, T, cx, cy, extra = 'repeatCount="indefinite"') =>
  `<animateTransform attributeName="transform" type="rotate" values="${ang.map((a) => `${f1(a)} ${cx} ${cy}`).join(";")}" dur="${f2(T)}s" calcMode="linear" ${extra}/>`;
const opaA = (vals, kts, T, extra = 'repeatCount="indefinite"') =>
  `<animate attributeName="opacity" values="${vals.join(";")}" keyTimes="${kts.map((k) => k.toFixed(4)).join(";")}" dur="${f2(T)}s" ${extra}/>`;

function tumble(dur, n, path, spin = true) {
  let o = "";
  for (let i = 0; i < n; i++) {
    const [c, d] = CLOTH[i % CLOTH.length], b = f2((i * dur) / n);
    const r = spin ? `<animateTransform attributeName="transform" type="rotate" from="0" to="-360" dur="${dur}s" begin="-${b}s" repeatCount="indefinite"/>` : "";
    o += `<g><animateMotion path="${path}" dur="${dur}s" begin="-${b}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="${SPL}"/><g transform="scale(.9)"><path d="${d}" fill="${c}">${r}</path></g></g>`;
  }
  return o;
}
const PILE_POS = [[80, 184, 10], [102, 190, -20], [124, 182, 30], [92, 172, 0], [114, 172, 60]];
const pile = (pos = PILE_POS, sc = 1) => CLOTH.map(([c, d], i) => `<g transform="translate(${pos[i][0]} ${pos[i][1]}) rotate(${pos[i][2]}) scale(${sc})"><path d="${d}" fill="${c}"/></g>`).join("");
function water(fill, level, slosh, dur, x0 = 20, w = 180) {
  let p = `M${x0} ${level}`;
  for (let x = 0; x < w; x += 30) p += " q15 -8 30 0";
  return `<path fill="${fill}" d="${p} v90 h-${Math.ceil(w / 30) * 30}z"><animateTransform attributeName="transform" type="translate" values="0 0;-${slosh} 3;0 0" dur="${dur}s" repeatCount="indefinite"/></path>`;
}
function bubbles(n, col = "#e1f5fe", y0 = 200, y1 = 125, x0 = 66, xw = 70) {
  let o = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + ((i * 37) % xw), r = 2 + (i % 3), d = 1.8 + (i % 4) * 0.5, b = f2(i * 0.45);
    o += `<circle cx="${x}" cy="${y0}" r="${r}" fill="${col}" opacity="0"><animate attributeName="cy" values="${y0};${y1}" dur="${d}s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.9;0" dur="${d}s" begin="${b}s" repeatCount="indefinite"/></circle>`;
  }
  return o;
}
function steamPuffs(pts, col = "#fff", maxO = 0.45) {
  return pts.map(([x, y0, y1, d, b, r0, r1]) =>
    `<circle cx="${x}" cy="${y0}" r="${r0}" fill="${col}" opacity="0"><animate attributeName="cy" values="${y0};${y1}" dur="${d}s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="r" values="${r0};${r1}" dur="${d}s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;${maxO};0" dur="${d}s" begin="${b}s" repeatCount="indefinite"/></circle>`).join("");
}
const foam = (y = 157, xs = [[62, 5], [74, 7], [88, 5], [102, 8], [116, 6], [130, 7], [142, 5]]) =>
  xs.map(([x, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".85"><animate attributeName="r" values="${r};${r + 2};${r}" dur="${f2(1.2 + i * 0.3)}s" repeatCount="indefinite"/></circle>`).join("");
const stream = (xs, y0 = 100, len = 60, w = 3) => xs.map(([x, b]) =>
  `<path d="M${x} ${y0} v10" stroke="#b3e5fc" stroke-width="${w}" stroke-linecap="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="0 0;0 ${len}" dur="0.9s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.9;.9;0" dur="0.9s" begin="${b}s" repeatCount="indefinite"/></path>`).join("");
const shakeVals = (vels, amp) => vels.map((v, i) => `${f2((Math.abs(v) > 0.1 ? amp : 0) * (i % 2 ? 1 : -1))} 0`).join(";");

const DEFS = `<filter id="nat" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="2.6"/><feOffset dy="3"/><feComponentTransfer><feFuncA type="linear" slope=".32"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<radialGradient id="hot" cx=".5" cy=".6" r=".6"><stop offset="0" stop-color="#ff9800" stop-opacity=".45"/><stop offset="1" stop-color="#ff5722" stop-opacity="0"/></radialGradient>
<radialGradient id="cold" cx=".5" cy=".6" r=".6"><stop offset="0" stop-color="#4fc3f7" stop-opacity=".35"/><stop offset="1" stop-color="#4fc3f7" stop-opacity="0"/></radialGradient>
<linearGradient id="foamW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fc3f7" stop-opacity=".75"/><stop offset="1" stop-color="#0277bd" stop-opacity=".8"/></linearGradient>
<linearGradient id="clearW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b3e5fc" stop-opacity=".6"/><stop offset="1" stop-color="#4fc3f7" stop-opacity=".55"/></linearGradient>`;

/* ============================== ZAWARTOŚĆ BĘBNA – OKNO OKRĄGŁE (od przodu) ============================== */
const CW = "M100 188 A40 40 0 0 1 62 136 Q70 128 78 140 L98 186";
const CCW = "M100 188 A40 40 0 0 0 138 136 Q130 128 122 140 L102 186";
function lifters(anim, color = "#546e7a") {
  return `<g>${anim}<circle cx="100" cy="150" r="49" fill="none" stroke="#263238" stroke-width="2" stroke-dasharray="3 5" opacity=".6"/>` +
    [0, 120, 240].map((a) => `<path d="M96 101 h8 l-2 10 h-4z" fill="${color}" transform="rotate(${a} 100 150)"/>`).join("") + "</g>";
}
/** Pranie/płukanie: obroty w lewo, przerwa, w prawo. Zwraca {inner, shake}. */
function rockDrum({ v = 0.75, run = 9, pause = 3, waterSvg = "", extra = "", amp = 0.35, color = "#546e7a", cw = CW, ccw = CCW }) {
  const r = 0.8, segs = [[r, 0, v], [run, v, v], [r, v, 0], [pause, 0, 0], [r, 0, -v], [run, -v, -v], [r, -v, 0], [pause, 0, 0]];
  const { ang, vel, T } = profile(segs);
  const t1 = (2 * r + run) / T, t2 = t1 + pause / T, t3 = t2 + (2 * r + run) / T, e = 0.01;
  const vcw = opaA([1, 1, 0, 0, 1], [0, t1 - e, t1, 1 - e, 1], T);
  const vccw = opaA([0, 0, 1, 1, 0, 0], [0, t2 - e, t2, t3 - e, t3, 1], T);
  const vpile = opaA([0, 0, 1, 1, 0, 0, 1, 1], [0, t1 - e, t1, t2 - e, t2, t3 - e, t3, 1], T);
  const inner = lifters(rotA(ang, T, 100, 150), color) + `<g opacity="0">${vcw}${tumble(1.5, 5, cw)}</g>` +
    `<g opacity="0">${vccw}${tumble(1.5, 5, ccw)}</g><g opacity="0">${vpile}${pile()}</g>` + waterSvg + extra;
  const shake = amp ? `<animateTransform attributeName="transform" type="translate" values="${shakeVals(vel, amp)}" dur="${f2(T)}s" repeatCount="indefinite"/>` : "";
  return { inner, shake };
}
function spinDrum(vmax) {
  const segs = [[3, 0, 0.6], [3, 0.6, 1], [1.5, 1, 1], [4, 1, vmax * 0.6], [3, vmax * 0.6, vmax]];
  const { ang, vel, T } = profile(segs);
  const A = ang[ang.length - 1] % 360, ts = 3 / T;
  const ramp = rotA(ang, T, 100, 150, 'fill="freeze" id="rozruch"');
  const full = `<animateTransform attributeName="transform" type="rotate" from="${f1(A)} 100 150" to="${f1(A + 360)} 100 150" dur="${(1 / vmax).toFixed(3)}s" begin="rozruch.end" repeatCount="indefinite"/>`;
  const tum = `<g>${opaA([1, 1, 0], [0, ts, Math.min(1, ts + 0.05)], T, 'fill="freeze"')}${tumble(1.6, 5, CW)}</g>`;
  const ring = CLOTH.map(([c, d], i) => `<path d="${d}" fill="${c}" transform="rotate(${i * 72} 100 150) translate(100 108)"/>`).join("");
  const ringG = `<g opacity="0">${opaA([0, 0, 1, 1], [0, ts, Math.min(1, ts + 0.05), 1], T, 'fill="freeze"')}<g>${ramp}${full}${ring}<circle cx="100" cy="150" r="49" fill="none" stroke="#263238" stroke-width="2" stroke-dasharray="3 5" opacity=".6"/></g></g>`;
  const wat = `<path fill="url(#clearW)" d="M20 172 q15 -8 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 v80 h-180z"><animateTransform attributeName="transform" type="translate" values="0 0;0 52" dur="6s" fill="freeze"/></path>`;
  const kts = [], ops = [];
  for (let i = 0; i < vel.length; i += 5) { kts.push(i / (vel.length - 1)); ops.push(f2(Math.min(1, Math.abs(vel[i]) / vmax) * 0.35)); }
  kts.push(1); ops.push("0.35");
  const blur = `<circle cx="100" cy="150" r="40" fill="none" stroke="#fff" stroke-width="12" stroke-dasharray="40 30" opacity="0"><animate attributeName="opacity" values="${ops.join(";")}" keyTimes="${kts.map((k) => k.toFixed(4)).join(";")}" dur="${f2(T)}s" fill="freeze"/><animateTransform attributeName="transform" type="rotate" from="0 100 150" to="360 100 150" dur="0.3s" repeatCount="indefinite"/></circle>`;
  const amp = (v) => 0.2 + 1.4 * Math.min(1, Math.abs(v) / 4);
  const sh = vel.map((v, i) => `${f2(amp(v) * (i % 2 ? 1 : -1))} ${f2(0.3 * amp(v) * (i % 4 < 2 ? 1 : -1))}`).join(";");
  const a = amp(vmax);
  const shake = `<animateTransform attributeName="transform" type="translate" values="${sh}" dur="${f2(T)}s" fill="freeze" id="trzes"/>` +
    `<animateTransform attributeName="transform" type="translate" values="0 0;${f2(a)} ${f2(a * 0.3)};-${f2(a)} -${f2(a * 0.3)};0 0" dur="0.12s" begin="trzes.end" repeatCount="indefinite"/>`;
  return { inner: wat + tum + ringG + blur + '<circle cx="100" cy="150" r="10" fill="#37474f"/>', shake };
}
function dryDrum({ heat = true, steam = false, v = 0.8 }) {
  const segs = [[0.8, 0, v], [20, v, v], [0.8, v, 0], [1.5, 0, 0], [0.8, 0, -v], [6, -v, -v], [0.8, -v, 0], [1.5, 0, 0]];
  const { ang, T } = profile(segs);
  const t1 = 21.6 / T, t2 = t1 + 1.5 / T, t3 = t2 + 7.6 / T, e = 0.01;
  const glow = heat ? `<circle cx="100" cy="150" r="52" fill="url(#hot)"><animate attributeName="opacity" values=".6;1;.6" dur="3s" repeatCount="indefinite"/></circle>`
    : `<circle cx="100" cy="150" r="52" fill="url(#cold)"/>`;
  const puffs = steamPuffs([[78, 175, 110, 2.6, 0, 4, 11], [100, 175, 110, 3, 0.9, 4, 11], [122, 175, 110, 2.4, 1.6, 4, 11], [90, 175, 110, 2.8, 2.1, 4, 11]], "#fff", steam ? 0.6 : heat ? 0.35 : 0.15);
  return glow + lifters(rotA(ang, T, 100, 150), "#6d4c41") +
    `<g opacity="0">${opaA([1, 1, 0, 0, 1], [0, t1 - e, t1, 1 - e, 1], T)}${tumble(1.5, 5, CW)}</g>` +
    `<g opacity="0">${opaA([0, 0, 1, 1, 0, 0], [0, t2 - e, t2, t3 - e, t3, 1], T)}${tumble(1.5, 5, CCW)}</g>` +
    `<g opacity="0">${opaA([0, 0, 1, 1, 0, 0, 1, 1], [0, t1 - e, t1, t2 - e, t2, t3 - e, t3, 1], T)}${pile()}</g>` + puffs +
    (heat ? "" : `<text x="100" y="135" text-anchor="middle" font-size="16" fill="#90caf9" opacity=".8">❄</text>`);
}
const check = `<circle cx="100" cy="140" r="18" fill="#66bb6a"><animate attributeName="r" values="0;20;18" dur=".6s" fill="freeze"/></circle><path d="M91 140 l6 6 l12 -13" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const pauseIco = `<g><animate attributeName="opacity" values=".9;.35;.9" dur="1.6s" repeatCount="indefinite"/><circle cx="100" cy="138" r="17" fill="#ffb300"/><rect x="93" y="129" width="5" height="18" rx="1.5" fill="#fff"/><rect x="102" y="129" width="5" height="18" rx="1.5" fill="#fff"/></g>`;
const errIco = `<circle cx="100" cy="140" r="18" fill="#e57373"><animate attributeName="opacity" values="1;.4;1" dur="1s" repeatCount="indefinite"/></circle><rect x="97.5" y="128" width="5" height="15" rx="2" fill="#fff"/><circle cx="100" cy="149" r="3" fill="#fff"/>`;

/** Zawartość okrągłego okna dla etapu. */
function portholeContent(stage, dev, o) {
  const steamExtra = o.steam ? steamPuffs([[80, 170, 115, 2.4, 0, 3, 9], [112, 172, 112, 2.8, 1, 3, 10]], "#fff", 0.4) : "";
  switch (stage) {
    case "fill": {
      const rise = `<path fill="url(#clearW)" d="M20 200 q15 -6 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 v80 h-180z"><animate attributeName="d" dur="6s" repeatCount="indefinite" values="M20 200 q15 -6 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 v80 h-180z;M20 168 q15 -6 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 v80 h-180z;M20 200 q15 -6 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 v80 h-180z"/></path>`;
      const { ang, T } = profile([[1.5, 0, 0.3], [1.5, 0.3, 0], [1.5, 0, -0.3], [1.5, -0.3, 0]]);
      return { inner: lifters(rotA(ang, T, 100, 150)) + pile() + rise + stream([[92, 0], [100, 0.25], [108, 0.5], [96, 0.6], [104, 0.1]], 100, 70, 4), shake: "" };
    }
    case "wash": case "prewash":
      return rockDrum({ waterSvg: water("url(#foamW)", 158, 30, 1.4), extra: foam() + bubbles(8) + steamExtra });
    case "soak":
      return rockDrum({ v: 0.4, run: 3, pause: 10, waterSvg: water("url(#foamW)", 150, 20, 2.4), extra: bubbles(4), amp: 0.15 });
    case "heat": {
      const r = rockDrum({ v: 0.6, waterSvg: water("url(#foamW)", 158, 25, 1.6), extra: foam() + bubbles(10, "#fff3e0") });
      r.inner += `<rect x="55" y="196" width="90" height="4" rx="2" fill="#ff5722"><animate attributeName="opacity" values=".5;1;.5" dur="1.4s" repeatCount="indefinite"/></rect>` +
        [70, 100, 130].map((x, i) => `<path d="M${x} 190 q-4 -6 0 -12 q4 -6 0 -12" stroke="#ffab91" stroke-width="2" fill="none" opacity="0"><animate attributeName="opacity" values="0;.8;0" dur="1.8s" begin="${i * 0.5}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 6;0 -10" dur="1.8s" begin="${i * 0.5}s" repeatCount="indefinite"/></path>`).join("");
      return r;
    }
    case "steam":
      return rockDrum({ v: 0.45, run: 6, pause: 2, waterSvg: "", amp: 0.2,
        extra: steamPuffs([[70, 185, 105, 2.2, 0, 5, 14], [90, 190, 100, 2.6, 0.5, 5, 15], [110, 188, 104, 2.4, 1.0, 5, 14], [130, 186, 108, 2.0, 1.4, 5, 13], [100, 192, 110, 2.8, 1.8, 6, 16]], "#fff", 0.7) });
    case "rinse":
      return rockDrum({ v: 0.85, waterSvg: water("url(#clearW)", 165, 30, 1.8), extra: stream([[88, 0], [100, 0.3], [112, 0.6]]) + bubbles(4, "#e0f7fa") });
    case "drain": {
      const { ang, T } = profile([[4, 0, 0.4], [4, 0.4, 0]]);
      return { inner: lifters(rotA(ang, T, 100, 150)) + pile() + `<path fill="url(#clearW)" d="M20 160 q15 -6 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 v80 h-180z"><animateTransform attributeName="transform" type="translate" values="0 0;0 48" dur="7s" repeatCount="indefinite"/></path>` +
        `<path d="M100 196 v8" stroke="#4fc3f7" stroke-width="3" stroke-linecap="round"><animate attributeName="opacity" values="1;.3;1" dur=".6s" repeatCount="indefinite"/></path>`, shake: "" };
    }
    case "spin": return spinDrum(o.vmax || 2.7);
    case "dry": return { inner: dryDrum({ heat: true }), shake: "" };
    case "cool": return { inner: dryDrum({ heat: false }), shake: "" };
    case "anticrease": {
      const turn = `<animateTransform attributeName="transform" type="rotate" values="0 100 150;0 100 150;90 100 150;90 100 150" keyTimes="0;.7;.85;1" dur="8s" repeatCount="indefinite"/>`;
      return { inner: lifters(turn, "#5d6d7e") + pile() + (dev === "dryer" ? `<text x="100" y="135" text-anchor="middle" font-size="18" fill="#90caf9" opacity=".8">❄</text>` : ""), shake: "" };
    }
    case "done": return { inner: pile() + check, shake: "" };
    case "pause": return { inner: (dev === "washer" ? '<path fill="url(#clearW)" d="M20 170 h180 v80 h-180z"/>' : "") + pile() + pauseIco, shake: "" };
    case "error": return { inner: pile() + errIco, shake: "" };
    case "door": case "idle": return { inner: pile(), shake: "" };
    default: return { inner: "", shake: "" }; // off / unavailable
  }
}

/* ============================== KORPUSY ============================== */
function dispText(x, y, label, accent, maxW = 58) {
  if (!label) return "";
  const fs = label.length > 6 ? Math.min(10, maxW / (label.length * 0.66)) : 10;
  return `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="${f1(fs)}" font-weight="700" letter-spacing="${label.length > 6 ? ".2" : "1"}" fill="${accent}">${label}</text>`;
}
function dial(cx, cy, r, s) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${s.dial}" stroke="${s.dialEdge}" stroke-width="2"/>` +
    (s.dialCenter ? `<circle cx="${cx}" cy="${cy}" r="${r * 0.55}" fill="${s.dialCenter}"/>` : "") +
    `<path d="M${cx} ${cy - r + 2} v${r * 0.45}" stroke="${s.dialCenter ? s.dial : s.dialEdge}" stroke-width="2" stroke-linecap="round"/>` +
    (s.chrome ? `<circle cx="${cx - r * 0.3}" cy="${cy - r * 0.35}" r="${r * 0.25}" fill="#fff" opacity=".35"/>` : "");
}
function grads(s) {
  return `<linearGradient id="body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.body}"/><stop offset="1" stop-color="${s.body2}"/></linearGradient>` +
    `<radialGradient id="glass" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="${s.glass1}"/><stop offset="1" stop-color="${s.glass2}"/></radialGradient>` +
    `<linearGradient id="ringG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${s.ring2}"/><stop offset=".5" stop-color="${s.ring}"/><stop offset="1" stop-color="${s.ring2}"/></linearGradient>`;
}
const wrapSvg = (defs, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 250" width="200" height="250" shape-rendering="geometricPrecision"><defs>${DEFS}${defs}</defs><g filter="url(#nat)">${body}</g></svg>`;

/** Pralka / suszarka ładowana od przodu (EU) – też suszarka „us” (szersza, panel z tyłu). */
function frontLoader(s, dev, stage, label, accent, content, us = false) {
  const led = stage !== "off" && stage !== "unavailable";
  let panel;
  if (us) {
    panel = `<rect x="12" y="14" width="176" height="40" rx="10" fill="${s.panel}"/><rect x="12" y="46" width="176" height="8" fill="${s.panel}"/>` +
      dial(36, 34, 12, s) + dial(164, 34, 12, s) + `<rect x="66" y="25" width="68" height="18" rx="4" fill="${s.disp}"/>` + dispText(100, 38, label, accent);
  } else {
    const dl = s.dialPos === "left";
    const dx = dl ? 40 : 150, disx = dl ? 74 : 66, tx = dl ? 107 : 99;
    panel = `<rect x="15" y="22" width="170" height="44" rx="18" fill="${s.panel}"/><rect x="15" y="52" width="170" height="14" fill="${s.panel}"/>` +
      (s.strip ? `<rect x="15" y="62" width="170" height="3" fill="${s.strip}"/>` : "") +
      `<line x1="15" y1="66" x2="185" y2="66" stroke="${s.line}" stroke-width="1.5"/>` +
      (dev === "dryer" ? `<rect x="${dl ? 150 : 24}" y="32" width="${dl ? 26 : 34}" height="22" rx="4" fill="${s.body}" stroke="${s.line}"/><rect x="${dl ? 156 : 31}" y="40" width="${dl ? 14 : 20}" height="3" rx="1.5" fill="${s.line}"/>`
        : `<rect x="${dl ? 150 : 28}" y="34" width="${dl ? 26 : 30}" height="20" rx="5" fill="${s.body2}" opacity=".6"/>`) +
      dial(dx, 44, 10, s) + `<rect x="${disx}" y="35" width="66" height="18" rx="4" fill="${s.disp}"/>` + dispText(tx, 48, label, accent) +
      (led ? `<circle cx="${dl ? 64 : 172}" cy="44" r="3.5" fill="${accent}"><animate attributeName="opacity" values="1;.3;1" dur="1.2s" repeatCount="indefinite"/></circle>` : "");
  }
  const top = us ? 54 : 22;
  const ringW = dev === "dryer" && !us ? 5 : 8;
  let door = `<circle cx="100" cy="150" r="${us ? 70 : 66}" fill="url(#ringG)"/><circle cx="100" cy="150" r="${(us ? 70 : 66) - ringW}" fill="${s.ring2}"/>` +
    `<circle cx="100" cy="150" r="52" fill="url(#glass)"/><g clip-path="url(#drum)">${content.inner}</g>` +
    `<path d="M70 118 q20 -16 46 -8" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".25"/>` +
    (led ? `<circle cx="100" cy="150" r="62" fill="none" stroke="${accent}" stroke-width="3" opacity=".7"><animate attributeName="opacity" values=".85;.25;.85" dur="2s" repeatCount="indefinite"/></circle>` : "") +
    `<rect x="${us ? 164 : 160}" y="140" width="8" height="22" rx="3" fill="${s.handle}"/>`;
  if (stage === "door") {
    door = `<circle cx="100" cy="150" r="58" fill="${s.ring2}" opacity=".5"/><circle cx="100" cy="150" r="52" fill="url(#glass)"/><g clip-path="url(#drum)">${content.inner}</g>` +
      `<g transform="translate(34 150) scale(.42 1) translate(-34 -150)"><circle cx="100" cy="150" r="64" fill="url(#ringG)" stroke="${s.line}" stroke-width="3"/><circle cx="100" cy="150" r="50" fill="${s.glass1}" opacity=".6"/></g>`;
  }
  const body = `<g>${content.shake}<rect x="${us ? 10 : 15}" y="${top}" width="${us ? 180 : 170}" height="${242 - top}" rx="${us ? 12 : 18}" fill="url(#body)"/>${panel}${door}` +
    `<rect x="30" y="232" width="18" height="8" rx="2" fill="${s.feet}"/><rect x="152" y="232" width="18" height="8" rx="2" fill="${s.feet}"/></g>`;
  return wrapSvg(grads(s) + `<clipPath id="drum"><circle cx="100" cy="150" r="50"/></clipPath>`, (content.top || "") + body);
}

/* ---------- ładowana od góry: przekrój z widocznym wnętrzem ---------- */
/** Zawartość przekroju: pionowa oś (US, mieszadło/talerz) albo pozioma oś (EU). Okno: x,y,w,h. */
function topContent(stage, kind, W, o) {
  const { x, y, w, h } = W, cx = x + w / 2, floor = y + h - 6;
  const vert = kind === "us";
  // ścianka bębna: wzór perforacji przesuwany = obrót
  const patW = vert ? 14 : 10, patH = vert ? 10 : 14;
  let move = "", shake = "", pieces = "", wat = "", extra = "";
  const lvl = { fill: null, wash: 0.45, prewash: 0.45, soak: 0.35, heat: 0.45, steam: 0.9, rinse: 0.5, drain: null, spin: null }[stage];
  const wl = (f) => y + h * f;
  const surf = (fill, level, dur = 1.6) => {
    let p = `M${x - 20} ${level}`;
    for (let i = 0; i < w + 40; i += 20) p += " q10 -4 20 0";
    return `<path d="${p} V${y + h + 10} H${x - 20}z" fill="${fill}"><animateTransform attributeName="transform" type="translate" values="0 0;-20 1;0 0" dur="${dur}s" repeatCount="indefinite"/></path>`;
  };
  const axis = vert ? "x" : "y";
  const patMove = (dist, T, extraAttr = 'repeatCount="indefinite"') =>
    `<animateTransform attributeName="patternTransform" type="translate" values="${dist.map((d) => (vert ? `${f1(d)} 0` : `0 ${f1(d)}`)).join(";")}" dur="${f2(T)}s" calcMode="linear" ${extraAttr}/>`;
  const k = vert ? 0.12 : 0.09; // stopnie → px
  let patAnim = "";
  const rockSegs = (v, run, pause) => [[0.6, 0, v], [run, v, v], [0.6, v, 0], [pause, 0, 0], [0.6, 0, -v], [run, -v, -v], [0.6, -v, 0], [pause, 0, 0]];
  const clothes = (mode, T = 2.4) => {
    // ubrania: US – krążą poziomo wokół mieszadła; EU – podnoszone i spadające
    return CLOTH.map(([c, d], i) => {
      const yy = y + h * (0.55 + (i % 3) * 0.12), b = f2(i * 0.5);
      let path, kp = "";
      if (vert) path = `M${cx - w * 0.36} ${yy} Q${cx} ${yy + 10} ${cx + w * 0.36} ${yy} Q${cx} ${yy - 10} ${cx - w * 0.36} ${yy}`;
      else { const xx = x + 14 + ((i * 17) % (w - 28)); path = `M${xx} ${floor - 8} L${xx + 4} ${y + h * 0.3} L${xx - 2} ${floor - 8}`; }
      if (mode === "rock" && vert) kp = ' keyPoints="0;.5;0" keyTimes="0;.5;1" calcMode="linear"';
      return `<g><animateMotion path="${path}" dur="${T}s" begin="-${b}s" repeatCount="indefinite"${kp}/><g transform="scale(.7)"><path d="${d}" fill="${c}"><animateTransform attributeName="transform" type="rotate" from="0" to="${i % 2 ? 360 : -360}" dur="${f2(T * 1.3)}s" repeatCount="indefinite"/></path></g></g>`;
    }).join("");
  };
  const restPile = () => CLOTH.map(([c, d], i) => `<g transform="translate(${x + 18 + i * (w - 36) / 4} ${floor - 6 - (i % 2) * 6}) rotate(${i * 40}) scale(.7)"><path d="${d}" fill="${c}"/></g>`).join("");
  if (["wash", "prewash", "rinse", "heat", "soak", "steam"].includes(stage)) {
    const v = stage === "soak" ? 0.4 : stage === "steam" ? 0.4 : 0.8;
    const { ang, vel, T } = profile(rockSegs(v, stage === "soak" ? 3 : 7, stage === "soak" ? 8 : 2));
    patAnim = patMove(ang.map((a) => a * k), T);
    shake = `<animateTransform attributeName="transform" type="translate" values="${shakeVals(vel, 0.3)}" dur="${f2(T)}s" repeatCount="indefinite"/>`;
    pieces = vert ? clothes("rock", 2.2) : clothes("tumble", 1.8);
    if (lvl && stage !== "steam") wat = surf(stage === "rinse" ? "url(#clearW)" : "url(#foamW)", wl(1 - lvl));
    if (stage === "wash" || stage === "prewash" || stage === "heat") extra += bubbles(6, "#e1f5fe", floor, wl(1 - lvl) + 4, x + 10, w - 20);
    if (stage === "heat") extra += `<rect x="${x + 10}" y="${floor + 1}" width="${w - 20}" height="3" rx="1.5" fill="#ff5722"><animate attributeName="opacity" values=".5;1;.5" dur="1.4s" repeatCount="indefinite"/></rect>`;
    if (stage === "rinse") extra += stream([[cx - 10, 0], [cx, 0.3], [cx + 10, 0.6]], y - 4, h * 0.45);
    if (stage === "steam" || o.steam) extra += steamPuffs([[cx - 25, floor, y + 10, 2.4, 0, 5, 13], [cx, floor, y + 8, 2.8, 0.7, 5, 14], [cx + 25, floor, y + 12, 2.2, 1.3, 5, 12]], "#fff", stage === "steam" ? 0.7 : 0.35);
  } else if (stage === "spin") {
    const vmax = o.vmax || 2.7;
    const segs = [[3, 0, 0.6], [3, 0.6, 1], [1.5, 1, 1], [4, 1, vmax * 0.6], [3, vmax * 0.6, vmax]];
    const { ang, vel, T } = profile(segs);
    const end = ang[ang.length - 1] * k, per = vert ? patW : patH;
    patAnim = patMove(ang.map((a) => a * k), T, 'fill="freeze" id="rozruch"') +
      `<animateTransform attributeName="patternTransform" type="translate" from="${vert ? `${f1(end)} 0` : `0 ${f1(end)}`}" to="${vert ? `${f1(end + per * 4)} 0` : `0 ${f1(end + per * 4)}`}" dur="${f2(4 * per / (vmax * 360 * k))}s" begin="rozruch.end" repeatCount="indefinite"/>`;
    // ubrania dociśnięte do ścianek
    if (vert) {
      pieces = CLOTH.map(([c, d], i) => {
        const yy = y + h * (0.3 + i * 0.12);
        const path = `M${x + 6} ${yy} L${x + w - 6} ${yy} L${x + 6} ${yy}`;
        return `<g><animateMotion path="${path}" dur="1.6s" begin="${-i * 0.3}s" repeatDur="3s" fill="freeze"/>` +
          `<animateMotion path="${path}" dur="${f2(1 / vmax)}s" begin="${f2(8 - i * 0.05)}s" repeatCount="indefinite"/><g transform="scale(.6)"><path d="${d}" fill="${c}"/></g></g>`;
      }).join("");
    } else {
      pieces = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#cl)" opacity=".9"/>`;
    }
    wat = `<g>${surf("url(#clearW)", wl(0.55))}<animateTransform attributeName="transform" type="translate" values="0 0;0 ${f1(h * 0.5)}" dur="6s" fill="freeze"/></g>`;
    const amp = (v) => 0.2 + 1.3 * Math.min(1, Math.abs(v) / 4), a = amp(vmax);
    shake = `<animateTransform attributeName="transform" type="translate" values="${vel.map((v, i) => `${f2(amp(v) * (i % 2 ? 1 : -1))} ${f2(0.3 * amp(v) * (i % 4 < 2 ? 1 : -1))}`).join(";")}" dur="${f2(T)}s" fill="freeze" id="trzes"/>` +
      `<animateTransform attributeName="transform" type="translate" values="0 0;${f2(a)} ${f2(a * 0.3)};-${f2(a)} -${f2(a * 0.3)};0 0" dur="0.12s" begin="trzes.end" repeatCount="indefinite"/>`;
  } else if (stage === "fill") {
    pieces = restPile();
    wat = `<g>${surf("url(#clearW)", floor)}<animateTransform attributeName="transform" type="translate" values="0 0;0 -${f1(h * 0.45)};0 0" dur="6s" repeatCount="indefinite"/></g>`;
    extra = stream([[cx - 8, 0], [cx, 0.25], [cx + 8, 0.5]], y - 4, h * 0.6, 4);
  } else if (stage === "drain") {
    pieces = restPile();
    wat = `<g>${surf("url(#clearW)", wl(0.5))}<animateTransform attributeName="transform" type="translate" values="0 0;0 ${f1(h * 0.5)}" dur="7s" repeatCount="indefinite"/></g>`;
  } else if (stage === "done") { pieces = restPile(); extra = check.replace(/cx="100" cy="140"/, `cx="${cx}" cy="${y + h * 0.4}"`).replace("M91 140", `M${cx - 9} ${y + h * 0.4}`); }
  else if (stage === "pause") { pieces = restPile(); wat = surf("url(#clearW)", wl(0.6), 4); extra = pauseIco.replace(/cx="100" cy="138"/, `cx="${cx}" cy="${y + h * 0.4}"`).replace(/x="93" y="129"/, `x="${cx - 7}" y="${y + h * 0.4 - 9}"`).replace(/x="102" y="129"/, `x="${cx + 2}" y="${y + h * 0.4 - 9}"`); }
  else if (stage === "error") { pieces = restPile(); extra = `<circle cx="${cx}" cy="${y + h * 0.4}" r="16" fill="#e57373"><animate attributeName="opacity" values="1;.4;1" dur="1s" repeatCount="indefinite"/></circle><text x="${cx}" y="${y + h * 0.4 + 6}" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">!</text>`; }
  else if (stage !== "off" && stage !== "unavailable") pieces = restPile();

  // mieszadło (US) – obrót pokazany zmianą szerokości łopatek
  let agit = "";
  if (vert) {
    const turning = ["wash", "prewash", "rinse", "heat", "soak", "steam"].includes(stage);
    const fins = `<g transform="translate(${cx} 0)"><g>${turning ? `<animateTransform attributeName="transform" type="scale" values="1 1;-1 1;1 1" dur="1.1s" repeatCount="indefinite"/>` : ""}` +
      `<g transform="translate(${-cx} 0)">` + [0.35, 0.55, 0.75].map((f) => `<path d="M${cx} ${y + h * f} l14 6 v4 l-14 -5z" fill="#cfd8dc"/>`).join("") + `</g></g></g>`;
    agit = o.impeller ? `<ellipse cx="${cx}" cy="${floor}" rx="${w * 0.32}" ry="5" fill="#b0bec5"/><ellipse cx="${cx}" cy="${floor - 2}" rx="${w * 0.12}" ry="3" fill="#eceff1"/>`
      : `<rect x="${cx - 5}" y="${y + h * 0.22}" width="10" height="${h * 0.78 - 6}" rx="4" fill="#eceff1"/>${fins}<rect x="${cx - 9}" y="${y + h * 0.18}" width="18" height="8" rx="4" fill="#cfd8dc"/>`;
  }
  const pattern = `<pattern id="perf" width="${patW}" height="${patH}" patternUnits="userSpaceOnUse">${patAnim}<rect width="${patW}" height="${patH}" fill="#3a464d"/>` +
    (vert ? `<rect x="0" y="0" width="1.5" height="${patH}" fill="#56646c"/><circle cx="7" cy="5" r="1.2" fill="#1d2529"/>` : `<rect x="0" y="0" width="${patW}" height="2" fill="#5c6a72"/><circle cx="5" cy="8" r="1.2" fill="#1d2529"/>`) + `</pattern>` +
    (vert ? "" : `<pattern id="cl" width="${w}" height="56" patternUnits="userSpaceOnUse">${patAnim.replace(' id="rozruch"', "").replace(/begin="rozruch.end"/, 'begin="8.6s"')}` +
      CLOTH.map(([c], i) => `<rect x="${4 + i * (w / 5)}" y="${(i * 11) % 40}" width="${w / 5 - 6}" height="12" rx="5" fill="${c}"/>`).join("") + `</pattern>`);
  const inner = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#perf)"/>` +
    `<linearGradient id="shade" x1="0" y1="0" x2="${vert ? 1 : 0}" y2="${vert ? 0 : 1}"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#shade)"/>` + pieces + wat + agit + extra;
  return { inner, shake, defs: pattern };
}

function topLoader(s, kind, stage, label, accent, content) {
  const led = stage !== "off" && stage !== "unavailable";
  let body;
  if (kind === "us") {
    const W = { x: 34, y: 104, w: 132, h: 118 };
    const c = content(W);
    body = `<g>${c.shake}` +
      `<rect x="14" y="16" width="172" height="42" rx="10" fill="${s.panel}"/><rect x="14" y="48" width="172" height="10" fill="${s.panel}"/>` +
      dial(36, 37, 12, s) + dial(164, 37, 12, s) + `<rect x="66" y="28" width="68" height="18" rx="4" fill="${s.disp}"/>` + dispText(100, 41, label, accent) +
      (led ? `<circle cx="140" cy="37" r="3" fill="${accent}"><animate attributeName="opacity" values="1;.3;1" dur="1.2s" repeatCount="indefinite"/></circle>` : "") +
      `<path d="M22 60 L178 60 L186 84 L14 84z" fill="${s.body}" stroke="${s.line}"/>` +
      (stage === "door" ? `<path d="M28 62 L172 62 L166 20 L34 20z" fill="${s.glass1}" opacity=".55" stroke="${s.line}"/>` : `<path d="M50 64 L150 64 L156 80 L44 80z" fill="${s.glass1}" opacity=".75"/><path d="M60 69 L100 69" stroke="#fff" stroke-width="2" opacity=".3"/>`) +
      `<rect x="14" y="84" width="172" height="158" rx="6" fill="url(#body)"/>` +
      `<rect x="${W.x - 4}" y="${W.y - 4}" width="${W.w + 8}" height="${W.h + 8}" rx="10" fill="${s.ring}"/>` +
      `<g clip-path="url(#win)">${c.inner}</g><rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" rx="7" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>` +
      (led ? `<rect x="${W.x - 4}" y="${W.y - 4}" width="${W.w + 8}" height="${W.h + 8}" rx="10" fill="none" stroke="${accent}" stroke-width="2.5" opacity=".7"><animate attributeName="opacity" values=".85;.25;.85" dur="2s" repeatCount="indefinite"/></rect>` : "") +
      `<rect x="26" y="232" width="18" height="8" rx="2" fill="${s.feet}"/><rect x="156" y="232" width="18" height="8" rx="2" fill="${s.feet}"/></g>`;
    return wrapSvg(grads(s) + c.defs + `<clipPath id="win"><rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" rx="7"/></clipPath>`, body);
  }
  // EU: wąska (40 cm), pokrywa na górze, panel na górnej krawędzi
  const W = { x: 62, y: 96, w: 76, h: 124 };
  const c = content(W);
  body = `<g>${c.shake}` +
    (stage === "door" ? `<path d="M50 34 L150 34 L142 6 L58 6z" fill="${s.panel}" stroke="${s.line}"/>` : `<path d="M50 34 L150 34 L144 22 L56 22z" fill="${s.panel}" stroke="${s.line}"/><rect x="88" y="25" width="24" height="4" rx="2" fill="${s.line}"/>`) +
    `<rect x="46" y="34" width="108" height="208" rx="10" fill="url(#body)"/>` +
    `<rect x="46" y="34" width="108" height="40" rx="10" fill="${s.panel}"/><rect x="46" y="64" width="108" height="10" fill="${s.panel}"/>` +
    `<line x1="46" y1="74" x2="154" y2="74" stroke="${s.line}" stroke-width="1.5"/>` +
    dial(134, 54, 10, s) + `<rect x="56" y="46" width="62" height="17" rx="4" fill="${s.disp}"/>` + dispText(87, 58, label, accent, 54) +
    `<rect x="${W.x - 4}" y="${W.y - 4}" width="${W.w + 8}" height="${W.h + 8}" rx="10" fill="${s.ring}"/>` +
    `<g clip-path="url(#win)">${c.inner}</g><rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" rx="7" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>` +
    (led ? `<rect x="${W.x - 4}" y="${W.y - 4}" width="${W.w + 8}" height="${W.h + 8}" rx="10" fill="none" stroke="${accent}" stroke-width="2.5" opacity=".7"><animate attributeName="opacity" values=".85;.25;.85" dur="2s" repeatCount="indefinite"/></rect>` : "") +
    `<rect x="56" y="232" width="16" height="8" rx="2" fill="${s.feet}"/><rect x="128" y="232" width="16" height="8" rx="2" fill="${s.feet}"/></g>`;
  return wrapSvg(grads(s) + c.defs + `<clipPath id="win"><rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" rx="7"/></clipPath>`, body);
}

/** Główna funkcja rysująca. */
function alcDraw({ dev, model, style, stage, label, accent, vmax, steam, impeller, heatTop = true }) {
  const s = style;
  if (dev === "washer" && (model === "top_us" || model === "top_eu")) {
    const kind = model === "top_us" ? "us" : "eu";
    return topLoader(s, kind, stage, label, accent, (W) => topContent(stage, kind, W, { vmax, steam, impeller }));
  }
  const content = portholeContent(stage, dev, { vmax, steam });
  if (dev === "dryer" && ["dry", "steam"].includes(stage) && heatTop) {
    content.top = [80, 100, 120].map((x, i) => `<path d="M${x} 18 q-6 -8 0 -16 q6 -8 0 -16" stroke="#ff8a65" stroke-width="3" fill="none" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;.9;0" dur="2s" begin="${i * 0.6}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 16;0 2" dur="2s" begin="${i * 0.6}s" repeatCount="indefinite"/></path>`).join("");
  }
  if (dev === "dryer" && stage === "steam") content.inner = dryDrum({ heat: true, steam: true, v: 0.5 });
  return frontLoader(s, dev, stage, label, accent, content, model === "us" || model === "front_us");
}

/* ============================== ROZPOZNAWANIE STANÓW ============================== */
const _norm = (s) => String(s ?? "").trim().toLowerCase().split(".").pop().replace(/[\s\-]+/g, "_");
const _NONE = ["", "unknown", "unavailable", "none", "null", "0", "no_state", "not_available"];

/** Etap z tekstu (LG, Samsung, Home Connect, Miele, Electrolux, Haier/hOn, ConnectLife...). */
function alcPhase(raw, device, map) {
  if (raw === undefined || raw === null) return null;
  const s = String(raw);
  if (map && Object.prototype.hasOwnProperty.call(map, s)) return map[s];
  const n = _norm(s);
  if (map && Object.prototype.hasOwnProperty.call(map, n)) return map[n];
  if (_NONE.includes(n) || /^(idle|standby|off|power_off|ready|stop|stopped|initial|inactive|delayed?_?start.*|reserved|waiting.*|programmed)$/.test(n)) return null;
  if (/pause/.test(n)) return "pause";
  if (/error|fault|alarm|failure/.test(n)) return "error";
  if (/crease|wrinkl|refresh_care|keep_fresh/.test(n)) return "anticrease";
  if (/cool/.test(n)) return device === "dryer" ? "cool" : "anticrease";
  if (/finish|^end|_end$|done|complete|unload|^end_/.test(n)) return "done";
  if (/steam|dampf|vapeur|vapor|para/.test(n)) return "steam";
  if (/pre_?wash|vorw/.test(n)) return "prewash";
  if (/soak|einweich/.test(n)) return "soak";
  if (/heat|heiz/.test(n)) return device === "dryer" ? "dry" : "heat";
  if (/rins|spül/.test(n)) return "rinse";
  if (/spin|centrif|schleud/.test(n)) return "spin";
  if (/drain|pump/.test(n)) return "drain";
  if (/dry|trock/.test(n)) return "dry";
  if (/fill|water|weigh|detect|sens|load_det/.test(n)) return "fill";
  if (/wash|main|run|active|progress|cycle|on$/.test(n)) return device === "dryer" ? "dry" : "wash";
  return null;
}
function alcStatus(raw) {
  const n = _norm(raw);
  if (n === "unavailable" || n === "unknown" || n === "") return "unavailable";
  if (/^(off|power_off|disconnected|none)$/.test(n)) return "off";
  if (/pause/.test(n)) return "pause";
  if (/error|alarm|fault|failure/.test(n)) return "error";
  if (/finish|^end|done|complete/.test(n)) return "done";
  if (/^(on|running|run|active|in_progress|inprogress|busy|working)$/.test(n) || /wash|dry|rins|spin|run|progress|steam/.test(n)) return "running";
  return "idle";
}
function alcMinutes(o) {
  if (!o) return null;
  const v = o.state;
  if (_NONE.includes(_norm(v)) && v !== "0") return null;
  if (o.attributes.device_class === "timestamp" || /^\d{4}-\d\d-\d\dT/.test(v)) {
    const t = Date.parse(v);
    return isNaN(t) ? null : Math.max(0, Math.round((t - Date.now()) / 60000));
  }
  const hm = /^(\d+):(\d\d)(?::(\d\d))?$/.exec(v);
  if (hm) return +hm[1] * 60 + +hm[2];
  const num = parseFloat(v);
  if (isNaN(num)) return null;
  const u = String(o.attributes.unit_of_measurement || "min").toLowerCase();
  return u === "h" ? Math.round(num * 60) : u === "s" ? Math.round(num / 60) : u === "d" ? Math.round(num * 1440) : Math.round(num);
}
const ACTIVE = ["fill", "wash", "prewash", "soak", "heat", "steam", "rinse", "drain", "spin", "dry", "cool", "anticrease", "pause"];

/* ============================== KARTA ============================== */
class AnimatedLaundryCard extends HTMLElement {
  static getStubConfig(hass) {
    const ids = Object.keys(hass?.states || {});
    const w = ids.find((e) => /^sensor\..*(washer|washing|pralk|waschm).*(status|state|run)/.test(e))
      || ids.find((e) => /^sensor\..*(washer|washing|pralk)/.test(e)) || "sensor.washer_status";
    return { entity: w, device: "washer", model: "front", style: "white" };
  }
  setConfig(config) {
    if (!config || !config.entity) throw new Error("animated-laundry-card: podaj 'entity' (stan pralki/suszarki)");
    this._config = { device: "washer", glass: true, show_steps: true, ...config };
    this._key = null;
    if (this._root) this._root.innerHTML = "";
    this._built = false;
    if (this._hass) this._update();
  }
  set hass(h) { this._hass = h; this._update(); }
  getCardSize() { return 3; }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }
  _t(k) {
    const lang = (this._config.language || this._hass?.locale?.language || this._hass?.language || "en").slice(0, 2);
    return (ALC_T[lang] || ALC_T.en)[k] ?? ALC_T.en[k] ?? k;
  }
  _st(id) { return id ? this._hass.states[id] : undefined; }
  _on(id) { const s = this._st(id); return !!s && ["on", "true", "1", "enabled", "yes"].includes(_norm(s.state)); }
  _style() {
    const c = this._config;
    const base = typeof c.style === "object" ? { ..._W, ...c.style } : { ..._W, ...(ALC_STYLES[String(c.style || "white").toLowerCase()] || {}) };
    return { ...base, ...(c.colors || {}) };
  }
  _model() {
    const c = this._config;
    const m = String(c.model || ALC_DEFAULT_MODEL[String(c.style || "").toLowerCase()] || "front").toLowerCase();
    return { front: "front", front_eu: "front", eu: "front", top: "top_eu", top_eu: "top_eu", top_us: "top_us", us: c.device === "dryer" ? "us" : "top_us", front_us: "front_us" }[m] || "front";
  }
  _build() {
    if (!this._root) this._root = this.attachShadow({ mode: "open" });
    const c = this._config;
    this._root.innerHTML = `
      <style>
        :host { display:block; }
        ha-card { display:block; overflow:hidden; cursor:pointer; padding:12px 14px; height:100%; box-sizing:border-box;
          ${c.glass ? `border-radius:26px; background: linear-gradient(135deg, rgba(255,255,255,.16), rgba(255,255,255,.04) 50%, rgba(255,255,255,.09)),
            color-mix(in srgb, var(--ha-card-background, var(--card-background-color)) 40%, transparent);
            backdrop-filter: blur(24px) saturate(180%); -webkit-backdrop-filter: blur(24px) saturate(180%);
            border:1px solid rgba(255,255,255,.22); box-shadow: inset 0 1px 1px rgba(255,255,255,.4), 0 10px 30px rgba(0,0,0,.28);` : ""}
          transition: transform .25s cubic-bezier(.2,.9,.3,1.4); }
        ha-card:active { transform: scale(.985); }
        .wrap { display:flex; align-items:center; gap:14px; }
        .pic { width:44%; max-width:${c.image_size || 190}px; flex:none; aspect-ratio:200/250; }
        .pic img { width:100%; height:100%; display:block; filter: drop-shadow(0 6px 10px rgba(0,0,0,.35)); }
        .info { display:flex; flex-direction:column; gap:3px; min-width:0; flex:1; }
        small { color:var(--secondary-text-color); font-size:.8em; text-transform:uppercase; letter-spacing:1px; }
        .prog { font-size:.95em; font-weight:600; color:var(--primary-text-color); }
        .prog .tag { font-size:.78em; font-weight:600; padding:1px 7px; border-radius:9px; margin-left:4px; background:rgba(255,255,255,.12); color:var(--secondary-text-color); white-space:nowrap; }
        .st { font-size:1.5em; line-height:1.15; font-weight:600; }
        .d { font-size:.88em; color:var(--secondary-text-color); line-height:1.35; }
        .d b { color:var(--primary-text-color); }
        .steps { display:flex; flex-wrap:wrap; align-items:center; column-gap:2px; row-gap:1px; }
        .steps span { white-space:nowrap; }
        .steps .ok { color:#66bb6a; } .steps .cur { font-weight:700; } .steps .todo { opacity:.6; } .steps .sep { opacity:.5; margin:0 3px; }
        .time { font-size:2em; line-height:1.1; margin-top:4px; }
        .bar { height:6px; border-radius:3px; background:rgba(127,127,127,.25); overflow:hidden; margin-top:6px; }
        .bar i { display:block; height:100%; width:0; border-radius:3px; transition: width 1s ease; }
        .hide { display:none !important; }
        @media (max-width:520px) { .st { font-size:1.3em; } .time { font-size:1.7em; } }
      </style>
      <ha-card><div class="wrap"><div class="pic"><img alt=""></div><div class="info">
        <small class="name"></small><span class="prog"></span><span class="st"></span><span class="d steps"></span>
        <span class="d det"></span><span class="time"></span><span class="d end"></span><div class="bar"><i></i></div>
      </div></div></ha-card>`;
    const $ = (s) => this._root.querySelector(s);
    this._el = { img: $("img"), name: $(".name"), prog: $(".prog"), st: $(".st"), steps: $(".steps"), det: $(".det"),
      time: $(".time"), end: $(".end"), bar: $(".bar"), fill: $(".bar i"), card: $("ha-card") };
    this._el.card.addEventListener("click", () => {
      const ta = this._config.tap_action || {};
      if (ta.action === "none") return;
      if (ta.action === "navigate" && ta.navigation_path) {
        history.pushState(null, "", ta.navigation_path);
        window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
        return;
      }
      const ev = new Event("hass-more-info", { bubbles: true, composed: true });
      ev.detail = { entityId: this._config.tap_entity || this._config.entity };
      this.dispatchEvent(ev);
    });
    this._built = true;
  }
  _stage() {
    const c = this._config, dev = c.device === "dryer" ? "dryer" : "washer";
    const main = this._st(c.entity);
    const status = main ? alcStatus(main.state) : "unavailable";
    const door = this._st(c.door_entity);
    const doorOpen = door && ["on", "open", "opened", "true"].includes(_norm(door.state));
    const phaseObj = this._st(c.phase_entity);
    const ph = alcPhase(phaseObj ? phaseObj.state : main?.state, dev, c.phase_map);
    let stage;
    if (status === "unavailable") stage = "unavailable";
    else if (status === "error" || ph === "error") stage = "error";
    else if (status === "pause" || ph === "pause") stage = "pause";
    else if (status === "running") stage = ph || (dev === "dryer" ? "dry" : "wash");
    else if (status === "done" || ph === "done" || ph === "anticrease") stage = ph === "anticrease" ? "anticrease" : "done";
    else stage = status === "off" ? "off" : "idle";
    if (doorOpen && !["wash", "prewash", "soak", "heat", "steam", "rinse", "drain", "spin", "fill", "dry", "cool"].includes(stage)) stage = "door";
    if (dev === "dryer" && ["wash", "prewash", "soak", "heat", "rinse", "spin", "drain", "fill"].includes(stage)) stage = "dry";
    return { dev, stage };
  }
  _rpm() {
    const s = this._st(this._config.spin_entity);
    const v = s ? parseFloat(s.state) : NaN;
    return isNaN(v) || v <= 0 ? null : v;
  }
  _update() {
    if (!this._hass || !this._config) return;
    if (!this._built) this._build();
    const c = this._config, e = this._el;
    const { dev, stage } = this._stage();
    const model = this._model();
    const steamOn = this._on(c.steam_entity);
    const rpm = this._rpm() || 1000;
    const vmax = Math.max(1.2, Math.min(4.5, (rpm / 1400) * 4));
    const lblKey = stage === "unavailable" ? "off" : stage;
    const label = lblKey === "off" || lblKey === "idle" ? "" : stage === "done" && dev === "dryer" ? this._t("d_done_dryer") : this._t("d_" + lblKey);
    const accent = c.color || ALC_ACCENT[stage] || "#4fc3f7";
    const styleKey = JSON.stringify([c.style, c.colors, model, c.impeller]);
    const key = [dev, stage, label, stage === "spin" ? Math.round(vmax * 10) : 0, steamOn && ACTIVE.includes(stage), styleKey].join("|");
    // obrazek generujemy TYLKO gdy zmienia się etap / wygląd – animacja nie restartuje się
    if (key !== this._key) {
      this._key = key;
      const svg = alcDraw({ dev, model, style: this._style(), stage: stage === "unavailable" ? "off" : stage, label, accent: ALC_ACCENT[stage] || accent,
        vmax, steam: steamOn && ["wash", "prewash", "heat"].includes(stage), impeller: !!c.impeller });
      e.img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    }
    e.name.textContent = c.name || this._t(dev);
    e.st.textContent = this._t(stage);
    e.st.style.color = accent;
    e.fill.style.background = accent;
    const active = ACTIVE.includes(stage);

    // program / cykl
    const pr = this._st(c.program_entity);
    let prog = "";
    if (pr && !_NONE.includes(_norm(pr.state))) {
      const raw = pr.state;
      prog = (c.program_map && (c.program_map[raw] ?? c.program_map[_norm(raw)])) ||
        (/^\d+$/.test(raw) ? (c.program_map ? `${this._t("program")} ${raw}` : "") : (this._hass.formatEntityState ? this._hass.formatEntityState(pr) : raw));
    }
    const tags = [];
    if (steamOn) tags.push("♨ " + this._t("steam_on"));
    e.prog.innerHTML = prog || tags.length ? `${prog ? this._esc(prog) : ""}${tags.map((t) => `<span class="tag">${this._esc(t)}</span>`).join("")}` : "";
    e.prog.classList.toggle("hide", !(prog || tags.length) || stage === "off" || stage === "unavailable");

    // etapy
    const order = dev === "dryer" ? ["dry", "cool", "anticrease"] : ["wash", "rinse", "spin"];
    const toStep = { fill: "wash", prewash: "wash", soak: "wash", heat: "wash", steam: dev === "dryer" ? "dry" : "wash", drain: "spin" };
    const cur = toStep[stage] || stage;
    let ci = order.indexOf(cur);
    let ord = order;
    if (dev === "dryer" && ci < 0) ci = -1;
    if (dev === "dryer" && cur !== "cool") ord = order.filter((k) => k !== "cool"), (ci = ord.indexOf(cur));
    if (c.show_steps && active && ci >= 0) {
      e.steps.innerHTML = ord.map((k, i) => `<span class="${i < ci ? "ok" : i === ci ? "cur" : "todo"}" ${i === ci ? `style="color:${accent}"` : ""}>${i < ci ? "✓" : i === ci ? "●" : "○"} ${this._t("s_" + k)}</span>`).join('<span class="sep">›</span>');
      e.steps.classList.remove("hide");
    } else e.steps.classList.add("hide");

    // szczegóły
    const det = [];
    const tp = this._st(c.temperature_entity);
    if (tp && !_NONE.includes(_norm(tp.state))) {
      const tv = parseFloat(tp.state);
      det.push("🌡 " + (isNaN(tv) ? (_norm(tp.state) === "cold" ? this._t("cold") : tp.state) : tv + "°C"));
    }
    if (this._rpm() && dev === "washer") det.push(`🌀 ${this._rpm()} ${this._t("rpm")}`);
    (c.extra_entities || []).forEach((id) => { const s = this._st(id); if (s) det.push(this._hass.formatEntityState ? this._hass.formatEntityState(s) : s.state); });
    e.det.textContent = det.join(" · ");
    e.det.classList.toggle("hide", !det.length || stage === "off" || stage === "unavailable");

    // czas
    const mins = active ? alcMinutes(this._st(c.remaining_entity)) : null;
    if (mins !== null && mins > 0) {
      e.time.textContent = (mins >= 60 ? Math.floor(mins / 60) + " h " : "") + (mins % 60) + " min";
      const end = new Date(Date.now() + mins * 60000);
      e.end.innerHTML = `${this._t("end_at")} <b>${end.toLocaleTimeString(this._hass.locale?.language || undefined, { hour: "2-digit", minute: "2-digit" })}</b>`;
      e.time.classList.remove("hide"); e.end.classList.remove("hide");
    } else {
      e.time.classList.add("hide");
      const hint = stage === "done" ? "take_out" : stage === "idle" ? "idle_hint" : stage === "off" || stage === "unavailable" ? "off_hint" : null;
      if (hint) { e.end.textContent = this._t(hint); e.end.classList.remove("hide"); } else e.end.classList.add("hide");
    }
    // postęp
    let pct = null;
    const ps = this._st(c.progress_entity);
    if (ps) pct = parseFloat(ps.state);
    if ((pct === null || isNaN(pct)) && mins !== null && c.total_entity) {
      const tot = alcMinutes(this._st(c.total_entity));
      if (tot) pct = 100 * (1 - mins / tot);
    }
    if (active && pct !== null && !isNaN(pct)) { e.fill.style.width = Math.max(0, Math.min(100, pct)) + "%"; e.bar.classList.remove("hide"); }
    else e.bar.classList.add("hide");
  }
  _esc(s) { return String(s ?? "").replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch])); }
}

if (!customElements.get("animated-laundry-card")) {
  customElements.define("animated-laundry-card", AnimatedLaundryCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "animated-laundry-card",
    name: "Animated Laundry Card",
    description: "Animowana pralka / suszarka – od przodu, od góry (EU/US), style marek, pranie, para, płukanie, wirowanie, suszenie",
    preview: true,
    documentationURL: "https://github.com/Webdroonix/ha-animated-laundry-card",
  });
  console.info(`%c ANIMATED-LAUNDRY-CARD %c v${ALC_VERSION} `, "background:#4fc3f7;color:#000;font-weight:700", "background:#333;color:#fff");
}
