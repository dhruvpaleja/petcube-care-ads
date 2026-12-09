// A Meta ad set for Petcube Care, written only from what petcube.com says (read 10 Dec 2026).
// Every number in an ad must trace back to CLAIMS; check() enforces it.

export const READ_ON = "10 Dec 2026";

export const CLAIMS = [
  { value: "$5.99/mo", text: "Care Bundle: FREE camera + Petcube Care starting from $5.99/mo" },
  { value: "90 days", text: "Replay up to 90 days of activity stored securely on the cloud" },
  { value: "30s", text: "Your daily pet's highlights in a 30s recap" },
  { value: "1-year", text: "Cancel anytime · 2-day shipping · 1-year warranty" },
];

// Real customer stories petcube.com publishes; the ads retell them, they don't invent new ones.
export const STORIES = [
  { pet: "Ziggy", who: "Jessica", what: "an asthma attack", how: "a sound alert reached her at work, and she got home in time to give Ziggy her medication" },
  { pet: "Tylo", who: "Ashley", what: "a shattered mirror", how: "an alert showed glass all over the floor, and her roommate cleaned it up before the dog got hurt" },
  { pet: "Douglas", who: "his family", what: "running away", how: "motion detection on a camera outside caught him at night, and they brought him home" },
];

export const HOOKS = [
  {
    id: "alert",
    angle: "Real story",
    kicker: "Petcube Care alerts",
    headline: "Her cat had an asthma attack. She was at work.",
    sub: "A Petcube Care sound alert got Jessica home in time to give Ziggy her medication.",
    cta: "Try Petcube Care",
    primary: "Ziggy has asthma. A Petcube Care sound alert reached Jessica at work, and she got home in time.",
    adHeadline: "Know more, worry less",
    page: { h1: "Hear about what matters, not every yawn.", sub: "Smart Alerts for barks, meows, people and motion, so you only get the notifications that count." },
  },
  {
    id: "recap",
    angle: "Daily recap",
    kicker: "Video history",
    headline: "What does your dog do all day? Watch the 30s recap.",
    sub: "Petcube Care cuts each day into a 30-second highlight video and keeps up to 90 days of history.",
    cta: "See the recap",
    primary: "Every day, Petcube Care turns your pet's best moments into a 30-second recap. Replay up to 90 days.",
    adHeadline: "Your pet's day in 30 seconds",
    page: { h1: "Your pet's whole day, in 30 seconds.", sub: "Daily highlight videos, smart filters and up to 90 days of history in the cloud." },
  },
  {
    id: "offer",
    angle: "Offer",
    kicker: "Care Bundle",
    headline: "The camera is free. Peace of mind is $5.99/mo.",
    sub: "Petcube Cam with Petcube Care from $5.99 a month. Cancel anytime, 1-year warranty.",
    cta: "Get the bundle",
    primary: "Petcube Cam + Petcube Care from $5.99/mo. The camera comes free with the bundle. Cancel anytime.",
    adHeadline: "Free camera with Petcube Care",
    page: { h1: "Free camera. Smart alerts. From $5.99/mo.", sub: "Cam or Bites 2 Lite with Petcube Care. 2-day shipping, 1-year warranty, cancel anytime." },
  },
];

// What I'd hand the motion designers and video editors, one per concept.
export const BRIEFS = {
  alert: { open: "Pet cam footage, timestamp in the corner, a cat coughing behind a table (UGC or library).", beats: ["Notification slides in: \"Sound detected\"", "Owner taps it, live view, zoom", "Text: Jessica got home in time"], end: "Try Petcube Care", avoid: "Medical claims. Say what the alert did, not that it saves lives." },
  recap: { open: "Fast montage of 6 clips from one day, each under a second, a progress bar filling to 0:30.", beats: ["Hook text: what does your dog do all day?", "Montage with the recap UI frame", "Replay up to 90 days"], end: "See the recap", avoid: "Slow pacing. The recap is the product, so the ad should feel like one." },
  offer: { open: "Unboxing on a doorstep: the camera, a \"FREE\" sticker, the app showing Care.", beats: ["Price card: from $5.99/mo", "Cancel anytime · 1-year warranty", "Camera set up on a shelf, pet walks in"], end: "Get the bundle", avoid: "Showing the full device price first. Lead with free, then the monthly." },
};

// Ideas for the product, each grounded in a story or feature on petcube.com.
export const IDEAS = [
  ["Send to vet", "Two of the published stories are medical (asthma, hives). One tap to share the alert clip and its time with a vet turns a scary moment into the most useful thing in the app."],
  ["Escape mode", "Douglas ran away and a camera caught him at night. Pairing the GPS Tracker's escape alerts with the Cam's motion alerts would tell a pet parent where the pet left and where it is now."],
  ["Recap as a reason to come back", "The 30-second daily recap is shareable by design. A weekly \"best of\" push or email gives lapsed subscribers a reason to open the app before they cancel."],
];

export const FORMATS = {
  square: { w: 1080, h: 1080, label: "1:1 feed" },
  portrait: { w: 1080, h: 1350, label: "4:5 feed" },
  story: { w: 1080, h: 1920, label: "9:16 story / reel" },
};

// Meta shows about 125 characters of primary text and 40 of the headline before truncating.
export const LIMITS = { primary: 125, adHeadline: 40, headline: 52 };

export function numbersIn(s) {
  return s.match(/\d(?:[\d,.]*\d)?/g) || [];
}

const allowed = new Set(["5.99", "9.99", "30", "90", "1", "2", "3"]);

export function check(hook) {
  const out = [];
  for (const k of ["primary", "adHeadline", "headline"]) if (hook[k].length > LIMITS[k]) out.push(`${k} is ${hook[k].length} chars, limit ${LIMITS[k]}`);
  for (const k of ["headline", "sub", "primary", "adHeadline", "kicker"]) {
    for (const n of numbersIn(hook[k])) if (!allowed.has(n)) out.push(`"${n}" in ${k} is not a number petcube.com publishes`);
  }
  for (const k of ["h1", "sub"]) for (const n of numbersIn(hook.page[k])) if (!allowed.has(n)) out.push(`"${n}" in page.${k} is not published`);
  return out;
}

// The 15-second video ad, beat by beat.
export const BEATS = [
  { id: "hook", dur: 3.2, lines: ["You're at work.", "Your dog isn't."] },
  { id: "alert", dur: 3.0, lines: ["Bark detected.", "Watch live."] },
  { id: "recap", dur: 3.0, lines: ["Missed it?", "Here's the 30s recap."] },
  { id: "offer", dur: 3.4, lines: ["Free camera.", "Care from $5.99/mo."] },
  { id: "end", dur: 2.6, lines: ["Know more,", "worry less."] },
];

export const duration = () => BEATS.reduce((s, b) => s + b.dur, 0);

export function at(t) {
  let s = 0;
  for (const b of BEATS) {
    if (t < s + b.dur) return { beat: b, local: t - s, p: (t - s) / b.dur, start: s };
    s += b.dur;
  }
  const last = BEATS[BEATS.length - 1];
  return { beat: last, local: last.dur, p: 1, start: s - last.dur };
}

const READ_CPS = 15;
export function checkVideo() {
  const out = [];
  for (const b of BEATS) {
    const chars = b.lines.join(" ").length;
    if (chars / READ_CPS > b.dur * 0.85) out.push(`${b.id}: ${chars} chars need ${(chars / READ_CPS).toFixed(1)}s to read, beat is ${b.dur}s`);
    for (const l of b.lines) for (const n of numbersIn(l)) if (!allowed.has(n)) out.push(`${b.id}: "${n}" not published`);
  }
  if (duration() > 15.5) out.push(`runs ${duration().toFixed(1)}s, aim for 15s or less`);
  return out;
}

const ts = (x) => { const ms = Math.round(x * 1000); const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60; return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")},${String(ms % 1000).padStart(3, "0")}`; };
export function captions() {
  let s = 0;
  return BEATS.map((b, i) => { const a = s; s += b.dur; return `${i + 1}\n${ts(a)} --> ${ts(s)}\n${b.lines.join(" ")}\n`; }).join("\n");
}

export function briefText(id) {
  const h = HOOKS.find((x) => x.id === id), b = BRIEFS[id];
  return [`Petcube Care · ${h.angle} · brief for editors`, "", `Open on: ${b.open}`, "", "Beats:", ...b.beats.map((x, i) => `${i + 1}. ${x}`), "", `End card: ${b.end}`, `Avoid: ${b.avoid}`, "", `Primary text: ${h.primary}`, `Headline: ${h.adHeadline}`].join("\n");
}
