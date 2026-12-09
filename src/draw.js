import { at, duration } from "../kit/ads.js";

const F = `"Inter Display", "Segoe UI", sans-serif`;
const M = `"JBMono", ui-monospace, monospace`;
const ease = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
const clamp = (x) => Math.min(1, Math.max(0, x));

export const C = { yellow: "#FDCB2F", amber: "#F4A614", navy: "#01109D", violet: "#3126C9", ink: "#1d1d1f", cream: "#f7f3ea", white: "#ffffff", red: "#FF4242", mute: "#6b6b70" };

export async function fontsReady() {
  if (!document.fonts) return;
  await Promise.all([document.fonts.load(`700 40px "Inter Display"`), document.fonts.load(`500 40px "Inter Display"`), document.fonts.load(`400 40px "JBMono"`)]).catch(() => {});
}

const THEME = {
  alert: { bg: C.navy, fg: C.white, sub: "rgba(255,255,255,.78)", kick: C.yellow, btn: C.yellow, btnFg: C.ink, tag: "rgba(255,255,255,.45)" },
  recap: { bg: C.cream, fg: C.ink, sub: C.mute, kick: C.violet, btn: C.ink, btnFg: C.white, tag: "rgba(0,0,0,.4)" },
  offer: { bg: C.yellow, fg: C.ink, sub: "rgba(29,29,31,.75)", kick: C.navy, btn: C.ink, btnFg: C.yellow, tag: "rgba(0,0,0,.45)" },
};

// Petcube's hexagon-cube mark, simplified.
export function mark(ctx, x, y, s, color, word = true) {
  ctx.save();
  const cx = x + s / 2, cy = y + s / 2, r = s / 2;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + (i * Math.PI) / 3; ctx.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); }
  ctx.closePath(); ctx.fillStyle = color; ctx.fill();
  ctx.strokeStyle = color === C.white ? C.navy : C.white; ctx.lineWidth = s * 0.08; ctx.lineJoin = "round";
  ctx.beginPath(); ctx.moveTo(cx - r * 0.45, cy - r * 0.22); ctx.lineTo(cx, cy + r * 0.02); ctx.lineTo(cx + r * 0.45, cy - r * 0.22); ctx.moveTo(cx, cy + r * 0.02); ctx.lineTo(cx, cy + r * 0.5); ctx.stroke();
  if (word) { ctx.fillStyle = color; ctx.font = `700 ${s * 0.78}px ${F}`; ctx.textBaseline = "middle"; ctx.fillText("Petcube", x + s * 1.25, cy + s * 0.04); }
  ctx.restore();
}

export function wrap(ctx, text, maxW) {
  const words = text.split(" "), lines = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

function button(ctx, x, y, label, u, bg, fg) {
  ctx.font = `700 ${30 * u}px ${F}`;
  const w = ctx.measureText(label).width + 64 * u, h = 76 * u;
  rr(ctx, x, y, w, h, 38 * u); ctx.fillStyle = bg; ctx.fill();
  ctx.fillStyle = fg; ctx.textBaseline = "middle"; ctx.fillText(label, x + 32 * u, y + h / 2 + 1);
  return w;
}

// A notification toast (no phone frame): icon, title, body, time.
export function toast(ctx, x, y, w, u, title, body, a = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  const h = 132 * u;
  ctx.shadowColor = "rgba(0,0,30,.35)"; ctx.shadowBlur = 40 * u; ctx.shadowOffsetY = 14 * u;
  rr(ctx, x, y, w, h, 28 * u); ctx.fillStyle = "rgba(255,255,255,.97)"; ctx.fill();
  ctx.shadowColor = "transparent";
  mark(ctx, x + 26 * u, y + 30 * u, 70 * u, C.navy, false);
  ctx.fillStyle = C.ink; ctx.font = `700 ${30 * u}px ${F}`; ctx.textBaseline = "alphabetic";
  ctx.fillText(title, x + 118 * u, y + 58 * u);
  ctx.fillStyle = C.mute; ctx.font = `500 ${25 * u}px ${F}`;
  ctx.fillText(body, x + 118 * u, y + 96 * u);
  ctx.font = `500 ${20 * u}px ${F}`; const t = "now"; ctx.fillText(t, x + w - 26 * u - ctx.measureText(t).width, y + 50 * u);
  ctx.restore();
  return h;
}

// The camera: white rounded body, dark lens with a glint.
function camera(ctx, cx, cy, s, glow = 0) {
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.25)"; ctx.shadowBlur = s * 0.25; ctx.shadowOffsetY = s * 0.08;
  rr(ctx, cx - s / 2, cy - s / 2, s, s * 1.05, s * 0.22); ctx.fillStyle = "#fbfbfb"; ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.beginPath(); ctx.arc(cx, cy - s * 0.04, s * 0.27, 0, Math.PI * 2); ctx.fillStyle = "#111"; ctx.fill();
  ctx.beginPath(); ctx.arc(cx, cy - s * 0.04, s * 0.14, 0, Math.PI * 2); ctx.fillStyle = "#24305e"; ctx.fill();
  ctx.beginPath(); ctx.arc(cx - s * 0.06, cy - s * 0.1, s * 0.04, 0, Math.PI * 2); ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.fill();
  if (glow > 0) { ctx.beginPath(); ctx.arc(cx + s * 0.32, cy + s * 0.38, s * 0.035, 0, Math.PI * 2); ctx.fillStyle = `rgba(74,222,128,${glow})`; ctx.fill(); }
  ctx.restore();
}

// A day as a filmstrip of moments, with a recap bar.
const MOMENTS = [["#f4a614", "Nap"], ["#3126c9", "Zoomies"], ["#ff4242", "Bark"], ["#01109d", "Window"], ["#4bb37a", "Treat"], ["#8a6cf0", "Hello"]];
function filmstrip(ctx, x, y, w, h, u, p = 1) {
  const n = MOMENTS.length, gap = 12 * u, fw = (w - gap * (n - 1)) / n;
  MOMENTS.forEach(([c, l], i) => {
    const a = clamp(p * n - i);
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a;
    rr(ctx, x + i * (fw + gap), y + (1 - a) * 20 * u, fw, h, 14 * u); ctx.fillStyle = c; ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.92)"; ctx.font = `700 ${Math.max(10, 20 * u)}px ${F}`; ctx.textBaseline = "alphabetic";
    ctx.fillText(l, x + i * (fw + gap) + 12 * u, y + h - 14 * u);
    ctx.restore();
  });
  const by = y + h + 26 * u;
  rr(ctx, x, by, w, 10 * u, 5 * u); ctx.fillStyle = "rgba(0,0,0,.12)"; ctx.fill();
  rr(ctx, x, by, w * clamp(p), 10 * u, 5 * u); ctx.fillStyle = C.violet; ctx.fill();
  ctx.font = `500 ${22 * u}px ${M}`; ctx.fillStyle = C.mute; ctx.fillText(`0:${String(Math.round(clamp(p) * 30)).padStart(2, "0")} / 0:30`, x, by + 46 * u);
}

function priceTag(ctx, x, y, u, a = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = C.ink; ctx.font = `800 ${150 * u}px ${F}`; ctx.letterSpacing = `${-6 * u}px`; ctx.textBaseline = "alphabetic";
  ctx.fillText("$5.99", x, y);
  const w = ctx.measureText("$5.99").width; ctx.letterSpacing = "0px";
  ctx.font = `700 ${44 * u}px ${F}`; ctx.fillText("/mo", x + w + 10 * u, y);
  ctx.restore();
}

function stamp(ctx, cx, cy, r, u, rot = -0.2) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2, rad = i % 2 ? r * 0.88 : r; ctx.lineTo(rad * Math.cos(a), rad * Math.sin(a)); }
  ctx.closePath(); ctx.fillStyle = C.amber; ctx.fill();
  ctx.fillStyle = C.white; ctx.font = `800 ${r * 0.52}px ${F}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("FREE", 0, 2 * u);
  ctx.restore();
}

function illustration(ctx, hook, x, y, w, h, u) {
  if (h < 200 * u) return;
  if (hook.id === "alert") {
    const tw = Math.min(w, 760 * u);
    toast(ctx, x, y + Math.min(40 * u, h * 0.1), tw, u, "Sound detected", "Coughing · Living room");
    if (h > 360 * u) toast(ctx, x + 40 * u, y + 190 * u, tw - 40 * u, u, "Person detected", "Hallway", 0.55);
  } else if (hook.id === "recap") {
    filmstrip(ctx, x, y + 10 * u, w, Math.min(240 * u, h - 90 * u), u, 0.72);
  } else {
    const s = Math.min(260 * u, h * 0.8);
    camera(ctx, x + w - s * 0.7, y + h / 2, s, 1);
    stamp(ctx, x + w - s * 1.25, y + h / 2 - s * 0.45, s * 0.3, u);
    if (h > 260 * u) priceTag(ctx, x, y + h / 2 + 50 * u, u);
  }
}

export function drawStatic(ctx, W, H, hook) {
  const u = W / 1080, pad = 84 * u, T = THEME[hook.id];
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = T.bg; ctx.fillRect(0, 0, W, H);
  mark(ctx, pad, pad, 52 * u, T.fg);
  ctx.textBaseline = "alphabetic";
  ctx.font = `700 ${24 * u}px ${M}`; ctx.fillStyle = T.kick;
  const ky = pad + 52 * u + (H > 1400 ? 200 : H > 1100 ? 120 : 84) * u;
  ctx.fillText(hook.kicker.toUpperCase(), pad, ky);
  const size = (H > 1400 ? 104 : H > 1100 ? 92 : 82) * u;
  ctx.font = `800 ${size}px ${F}`; ctx.letterSpacing = `${-size * 0.04}px`; ctx.fillStyle = T.fg;
  let y = ky + size * 1.05;
  for (const l of wrap(ctx, hook.headline, W - pad * 2)) { ctx.fillText(l, pad, y); y += size * 0.98; }
  ctx.letterSpacing = "0px";
  ctx.font = `500 ${32 * u}px ${F}`; ctx.fillStyle = T.sub;
  y += 14 * u;
  for (const l of wrap(ctx, hook.sub, W - pad * 2 - 60 * u)) { ctx.fillText(l, pad, y); y += 44 * u; }
  const by = H - pad - 76 * u;
  illustration(ctx, hook, pad, y + 40 * u, W - pad * 2, by - y - 90 * u, u);
  button(ctx, pad, by, hook.cta, u, T.btn, T.btnFg);
  ctx.font = `400 ${20 * u}px ${M}`; ctx.fillStyle = T.tag;
  const tag = "CONCEPT BY DHRUV PALEJA";
  ctx.fillText(tag, W - pad - ctx.measureText(tag).width, by + 48 * u);
}

function textIn(ctx, text, x, y, size, t0, t, u, color, weight = 800) {
  const p = ease((t - t0) / 0.55);
  if (p <= 0) return;
  ctx.save();
  ctx.globalAlpha = p; ctx.filter = `blur(${(1 - p) * 12 * u}px)`;
  ctx.font = `${weight} ${size}px ${F}`; ctx.letterSpacing = `${-size * 0.04}px`; ctx.fillStyle = color; ctx.textBaseline = "alphabetic";
  ctx.fillText(text, x, y + (1 - p) * 26 * u);
  ctx.restore();
}

const VBG = { hook: C.navy, alert: C.navy, recap: C.cream, offer: C.yellow, end: C.yellow };
const VFG = { hook: C.white, alert: C.white, recap: C.ink, offer: C.ink, end: C.ink };

export function drawVideo(ctx, W, H, t) {
  const u = W / 1080, pad = 84 * u;
  const { beat, local } = at(t);
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = VBG[beat.id]; ctx.fillRect(0, 0, W, H);
  // A soft wipe into each beat.
  if (local < 0.35) { ctx.fillStyle = C.yellow; ctx.fillRect(0, 0, W * (1 - ease(local / 0.35)), H); }
  const fg = VFG[beat.id];
  mark(ctx, pad, pad, 48 * u, fg);
  const size = 112 * u, ty = H * 0.24;
  const [l1, l2] = beat.lines;
  if (beat.id === "hook") {
    textIn(ctx, l1, pad, ty, size, 0.1, local, u, fg);
    textIn(ctx, l2, pad, ty + size, size, 1.1, local, u, C.yellow);
    camera(ctx, W / 2, H * 0.62, 340 * u, 0.5 + 0.5 * Math.sin(local * 6));
  } else if (beat.id === "alert") {
    textIn(ctx, l1, pad, ty, size, 0.05, local, u, fg);
    textIn(ctx, l2, pad, ty + size, size, 1.0, local, u, C.yellow);
    const a = ease(local / 0.5);
    toast(ctx, pad, H * 0.46 - (1 - a) * 80 * u, W - pad * 2, u, "Bark detected", "Living room · tap to watch live", a);
    if (local > 1.0) {
      const p = ease((local - 1.0) / 0.6);
      ctx.save(); ctx.globalAlpha = p;
      rr(ctx, pad, H * 0.58, W - pad * 2, 520 * u, 28 * u); ctx.fillStyle = "#0b0f3a"; ctx.fill();
      ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(pad + 40 * u, H * 0.58 + 44 * u, 10 * u, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = C.white; ctx.font = `700 ${26 * u}px ${M}`; ctx.fillText("LIVE", pad + 62 * u, H * 0.58 + 53 * u);
      camera(ctx, W / 2, H * 0.58 + 290 * u, 200 * u, 1);
      ctx.restore();
    }
  } else if (beat.id === "recap") {
    textIn(ctx, l1, pad, ty, size, 0.05, local, u, fg);
    textIn(ctx, l2, pad, ty + size, size * 0.9, 0.5, local, u, C.violet);
    filmstrip(ctx, pad, H * 0.48, W - pad * 2, 360 * u, u, ease(local / 2.6));
  } else if (beat.id === "offer") {
    textIn(ctx, l1, pad, ty, size, 0.05, local, u, fg);
    textIn(ctx, l2, pad, ty + size, size * 0.86, 0.6, local, u, C.navy);
    const a = ease((local - 0.3) / 0.6);
    camera(ctx, W * 0.62, H * 0.64, 380 * u, 1);
    if (a > 0) stamp(ctx, W * 0.36, H * 0.53, 130 * u * a, u);
    ctx.font = `600 ${30 * u}px ${F}`; ctx.fillStyle = "rgba(29,29,31,.7)";
    if (local > 1.4) ctx.fillText("Cancel anytime · 1-year warranty", pad, H * 0.84);
  } else {
    textIn(ctx, l1, pad, H * 0.42, size * 1.1, 0.05, local, u, fg);
    textIn(ctx, l2, pad, H * 0.42 + size * 1.1, size * 1.1, 0.3, local, u, C.navy);
    if (local > 0.8) { ctx.save(); ctx.globalAlpha = ease((local - 0.8) / 0.5); button(ctx, pad, H * 0.6, "Try Petcube Care", u, C.ink, C.yellow); ctx.restore(); }
  }
  ctx.font = `400 ${20 * u}px ${M}`; ctx.fillStyle = fg === C.white ? "rgba(255,255,255,.45)" : "rgba(0,0,0,.4)"; ctx.textBaseline = "alphabetic";
  ctx.fillText("CONCEPT AD BY DHRUV PALEJA", pad, H - pad * 0.7);
  const prog = t / duration();
  ctx.fillStyle = "rgba(0,0,0,.15)"; ctx.fillRect(0, 0, W, 6 * u);
  ctx.fillStyle = beat.id === "offer" || beat.id === "end" ? C.navy : C.yellow; ctx.fillRect(0, 0, W * prog, 6 * u);
}
