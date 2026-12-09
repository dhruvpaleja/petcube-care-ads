import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SmoothScroll, Reveal, Arrow, easeOut } from "./motion";
import { drawStatic, drawVideo, fontsReady } from "./draw.js";
import { HOOKS, BRIEFS, IDEAS, STORIES, FORMATS, LIMITS, CLAIMS, READ_ON, BEATS, check, duration, captions, briefText } from "../kit/ads.js";

const REPO = "https://github.com/dhruvpaleja/petcube-care-ads";
const reduce = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const word = (w, i, cls = "") => (
  <motion.span key={i} className={`inline-block mr-[0.22em] ${cls}`} initial={{ opacity: 0, y: "0.45em", filter: "blur(10px)" }}
    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1, delay: 0.15 + i * 0.07, ease: easeOut }}>{w}</motion.span>
);

function download(name, blob) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

function Video({ scale = 0.5, t: tOut, playing = true, onTime, className = "" }) {
  const ref = useRef(null);
  const st = useRef({ t: 0, last: 0 });
  useEffect(() => {
    let id = 0, live = true;
    const c = ref.current, ctx = c.getContext("2d"), total = duration();
    fontsReady().then(() => {
      if (reduce() && tOut == null) { drawVideo(ctx, c.width, c.height, 11); return; }
      const loop = (now) => {
        if (!live) return;
        const s = st.current;
        if (tOut != null) s.t = tOut; else if (playing) s.t = (s.t + (s.last ? (now - s.last) / 1000 : 0)) % total;
        s.last = now;
        drawVideo(ctx, c.width, c.height, s.t);
        onTime?.(s.t);
        id = requestAnimationFrame(loop);
      };
      id = requestAnimationFrame(loop);
    });
    return () => { live = false; cancelAnimationFrame(id); };
  }, [tOut, playing, onTime]);
  return <canvas ref={ref} width={1080 * scale} height={1920 * scale} className={className} role="img" aria-label="15-second concept video ad for Petcube Care" />;
}

async function recordVideo(onProgress) {
  await fontsReady();
  const c = document.createElement("canvas"); c.width = 1080; c.height = 1920;
  const ctx = c.getContext("2d"), total = duration();
  const type = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"].find((m) => window.MediaRecorder && MediaRecorder.isTypeSupported(m));
  if (!type) throw new Error("This browser can't record video. Chrome or Edge can.");
  const rec = new MediaRecorder(c.captureStream(30), { mimeType: type, videoBitsPerSecond: 8_000_000 });
  const chunks = []; rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  const done = new Promise((r) => (rec.onstop = r));
  rec.start(250);
  const t0 = performance.now();
  await new Promise((resolve) => {
    const step = () => { const t = (performance.now() - t0) / 1000; drawVideo(ctx, 1080, 1920, Math.min(t, total - 0.001)); onProgress(Math.min(1, t / total)); if (t < total + 0.2) requestAnimationFrame(step); else resolve(); };
    requestAnimationFrame(step);
  });
  rec.stop(); await done;
  return new Blob(chunks, { type: "video/webm" });
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -70]);
  return (
    <section ref={ref} className="relative overflow-hidden bg-[#01109D] text-white grid-bg">
      <motion.div style={{ y: y1 }} className="pointer-events-none absolute -bottom-[30%] -right-[10%] w-[60%] h-[80%] rounded-full blur-[120px] bg-[rgba(253,203,47,.35)]" />
      <div className="relative max-w-[1320px] mx-auto px-5 md:px-8 pt-14 md:pt-20 pb-20 md:pb-24 grid grid-cols-1 lg:grid-cols-[1.25fr_.75fr] gap-12 items-center">
        <div>
          <motion.p className="mono text-[12px] uppercase text-[#FDCB2F]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .8 }}>For Petcube's Creative Strategist role</motion.p>
          <h1 className="kin mt-5 text-[clamp(46px,6.8vw,102px)]">
            {"Three concepts".split(" ").map((w, i) => word(w, i))}
            <br />
            {"that sell Care.".split(" ").map((w, i) => word(w, i + 2, "text-[#FDCB2F]"))}
          </h1>
          <motion.p className="mt-7 text-[18px] md:text-[20px] text-white/80 max-w-[52ch] leading-relaxed" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: .7, ease: easeOut }}>
            The job is ad concepts for the Petcube Care subscription, briefs for your editors, and product ideas from what pet parents need. So here's all three: Meta statics in three sizes, a 15-second video ad, editor briefs, and three product ideas, written only from petcube.com.
          </motion.p>
          <motion.div className="mt-9 flex flex-wrap gap-3" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: .85, ease: easeOut }}>
            <a href="#statics" className="btn btn-p">See the ads <Arrow className="w-4 h-4" /></a>
            <a href="#ideas" className="btn btn-line">Product ideas</a>
          </motion.div>
        </div>
        <motion.div style={{ y: y2 }} className="mx-auto" initial={{ opacity: 0, y: 30, filter: "blur(12px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1.2, delay: .4, ease: easeOut }}>
          <div className="w-[min(70vw,320px)] rounded-[22px] overflow-hidden ring-1 ring-white/20 shadow-[0_30px_80px_-30px_rgba(0,0,0,.6)]"><Video className="w-full h-auto block" scale={0.4} /></div>
          <p className="mt-3 mono text-[11px] text-white/60 text-center">Live: the video ad, drawn frame by frame</p>
        </motion.div>
      </div>
    </section>
  );
}

const SHOTS = [["p2", "Petcube Care"], ["p3", "Care Bundle"], ["p1", "petcube.com"], ["p4", "The Creative Strategist role"]];
function Marquee() {
  const row = [...SHOTS, ...SHOTS, ...SHOTS];
  return (
    <section className="border-b border-line py-10 overflow-hidden bg-white">
      <p className="max-w-[1320px] mx-auto px-5 md:px-8 mono text-[12px] uppercase text-mute">Every line in the ads comes from these pages</p>
      <div className="mt-6 flex w-max gap-5 marq">
        {row.map(([f, l], i) => (
          <figure key={i} className="w-[300px] md:w-[420px] shrink-0">
            <img src={`./img/${f}.jpg`} alt={i < SHOTS.length ? `Petcube page: ${l}` : ""} loading="lazy" className="w-full aspect-[16/10] object-cover object-top rounded-xl border border-line" />
            <figcaption className="mt-2 text-[13px] text-mute">{l}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function StaticAd({ hook, format }) {
  const ref = useRef(null);
  const f = FORMATS[format];
  useEffect(() => { const c = ref.current; fontsReady().then(() => drawStatic(c.getContext("2d"), c.width, c.height, hook)); }, [hook, format]);
  const save = async () => {
    await fontsReady();
    const c = document.createElement("canvas"); c.width = f.w; c.height = f.h;
    drawStatic(c.getContext("2d"), f.w, f.h, hook);
    c.toBlob((b) => download(`petcube-care-${hook.id}-${format}.png`, b), "image/png");
  };
  const warn = check(hook);
  return (
    <Reveal className="min-w-0">
      <div className="rounded-[16px] overflow-hidden border border-line bg-white"><canvas ref={ref} width={f.w / 2} height={f.h / 2} className="w-full h-auto block" role="img" aria-label={`Static ad: ${hook.headline}`} /></div>
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <p className="mono text-[12px] uppercase text-mute">{hook.angle}</p>
        <button onClick={save} className="text-[14px] font-semibold text-blue hover:underline">Save PNG</button>
      </div>
      <dl className="mt-2 text-[14px] border-t border-line">
        {[["Primary text", hook.primary, LIMITS.primary], ["Headline", hook.adHeadline, LIMITS.adHeadline]].map(([k, v, lim]) => (
          <div key={k} className="py-2.5 border-b border-line">
            <dt className="flex justify-between text-mute text-[12.5px]"><span>{k}</span><span className="mono">{v.length}/{lim}</span></dt>
            <dd className="mt-1">{v}</dd>
          </div>
        ))}
      </dl>
      <p className={`mt-2 mono text-[12px] ${warn.length ? "text-[#c2410c]" : "text-[#047857]"}`}>{warn.length ? warn.join("; ") : "Fits Meta's limits · numbers all from petcube.com"}</p>
    </Reveal>
  );
}

function Statics() {
  const [format, setFormat] = useState("portrait");
  return (
    <section id="statics" className="border-b border-line">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28">
        <Reveal>
          <p className="mono text-[12px] uppercase text-blue">01 · Meta statics</p>
          <h2 className="kin mt-4 text-[clamp(36px,5.2vw,70px)] max-w-[18ch]">Fear, delight and a deal. Each in three sizes.</h2>
          <p className="mt-5 text-[17px] text-mute max-w-[62ch] leading-relaxed">A real customer story, the 30-second daily recap, and the free-camera bundle. Each comes with primary text cut to what Meta shows before "See more", and every number is one petcube.com already publishes.</p>
        </Reveal>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
          {Object.entries(FORMATS).map(([k, f]) => (
            <button key={k} onClick={() => setFormat(k)} className={`pb-1 border-b-2 ${format === k ? "border-blue font-semibold" : "border-transparent text-mute hover:text-ink"}`}>{f.label}</button>
          ))}
        </div>
        <div className={`mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 ${format === "story" ? "lg:max-w-[1000px]" : ""}`}>
          {HOOKS.map((h) => <StaticAd key={h.id + format} hook={h} format={format} />)}
        </div>
      </div>
    </section>
  );
}

const span = (i) => `${BEATS.slice(0, i).reduce((s, x) => s + x.dur, 0).toFixed(1)}–${BEATS.slice(0, i + 1).reduce((s, x) => s + x.dur, 0).toFixed(1)}s`;

function VideoSection() {
  const [playing, setPlaying] = useState(true);
  const [scrub, setScrub] = useState(null);
  const [now, setNow] = useState(0);
  const [rec, setRec] = useState(null);
  const tRef = useRef(0);
  const onTime = useRef((t) => { tRef.current = t; }).current;
  useEffect(() => { const i = setInterval(() => setNow(tRef.current), 120); return () => clearInterval(i); }, []);
  const total = duration();
  const cur = scrub ?? now;
  const exp = async () => { try { setRec(0); download("petcube-care-concept-9x16.webm", await recordVideo(setRec)); } catch (e) { alert(e.message); } setRec(null); };
  return (
    <section id="video" className="border-b border-line bg-white">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-10 lg:gap-16 items-center">
        <div className="mx-auto">
          <div className="w-[min(78vw,340px)] rounded-[20px] overflow-hidden border border-line"><Video className="w-full h-auto block" playing={playing && scrub == null} t={scrub} onTime={onTime} /></div>
          <div className="mt-4 flex items-center gap-3">
            <button onClick={() => setPlaying((p) => !p)} className="btn btn-ghost !py-2 !px-3 w-[78px] justify-center">{playing ? "Pause" : "Play"}</button>
            <input type="range" min={0} max={total} step={0.05} value={cur} aria-label="Scrub the video" onChange={(e) => setScrub(+e.target.value)} onPointerUp={() => setScrub(null)} onKeyUp={() => setScrub(null)} className="flex-1 accent-[#01109D]" />
            <span className="mono text-[12px] text-mute w-[44px] text-right">{cur.toFixed(1)}s</span>
          </div>
        </div>
        <div>
          <Reveal>
            <p className="mono text-[12px] uppercase text-blue">02 · Reel / story ad</p>
            <h2 className="kin mt-4 text-[clamp(36px,5.2vw,70px)] max-w-[15ch]">Fifteen seconds, five beats.</h2>
            <p className="mt-5 text-[17px] text-mute max-w-[56ch] leading-relaxed">Worry, alert, delight, offer, line. Every line can be read at 15 characters a second, a test fails if it can't, and the captions file comes from the same script. Click a beat to jump to it.</p>
          </Reveal>
          <ol className="mt-8 border-t border-line max-w-[560px]">
            {BEATS.map((b, i) => {
              const start = BEATS.slice(0, i).reduce((s, x) => s + x.dur, 0);
              const on = cur >= start && cur < start + b.dur;
              return (
                <li key={b.id}>
                  <button onClick={() => { setScrub(start + 1.2); setTimeout(() => setScrub(null), 60); }} className={`w-full text-left grid grid-cols-[96px_1fr] gap-3 py-3 border-b border-line text-[15px] transition-colors ${on ? "text-ink font-semibold" : "text-mute hover:text-ink"}`}>
                    <span className={`mono text-[12px] pt-0.5 ${on ? "text-blue" : ""}`}>{span(i)}</span><span>{b.lines.join(" ")}</span>
                  </button>
                </li>
              );
            })}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={exp} disabled={rec != null} className="btn btn-p">{rec != null ? `Recording ${Math.round(rec * 100)}%` : "Save 1080×1920 video"}</button>
            <button onClick={() => download("petcube-care-concept.srt", new Blob([captions()], { type: "text/plain" }))} className="btn btn-ghost">Captions (.srt)</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Briefs() {
  const [pick, setPick] = useState(0);
  const [copied, setCopied] = useState(false);
  const h = HOOKS[pick], b = BRIEFS[h.id];
  const copy = () => { navigator.clipboard?.writeText(briefText(h.id)); setCopied(true); setTimeout(() => setCopied(false), 1400); };
  return (
    <section id="briefs" className="border-b border-line">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-[.8fr_1.2fr] gap-10 lg:gap-16">
        <Reveal>
          <p className="mono text-[12px] uppercase text-blue">03 · Briefs for the editors</p>
          <h2 className="kin mt-4 text-[clamp(36px,5vw,66px)] max-w-[14ch]">What the motion team gets from me.</h2>
          <p className="mt-5 text-[17px] text-mute max-w-[48ch] leading-relaxed">The role reviews and steers motion designers and video editors, so each concept ships with a one-screen brief: the opening shot, the beats, the end card, and the one thing to avoid.</p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
            {HOOKS.map((x, i) => <button key={x.id} onClick={() => setPick(i)} className={`pb-1 border-b-2 ${pick === i ? "border-blue font-semibold" : "border-transparent text-mute hover:text-ink"}`}>{x.angle}</button>)}
          </div>
        </Reveal>
        <div className="rounded-[18px] border border-line bg-white overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-line">
            <span className="mono text-[12px] uppercase text-mute">Brief · {h.angle}</span>
            <button onClick={copy} className="text-[14px] font-semibold text-blue">{copied ? "Copied" : "Copy brief"}</button>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={h.id} className="p-6 md:p-8" initial={{ opacity: 0, y: 12, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .35, ease: easeOut }}>
              <p className="text-[12px] mono uppercase text-mute">Open on</p>
              <p className="mt-1 text-[18px] leading-snug">{b.open}</p>
              <ol className="mt-6 space-y-3">
                {b.beats.map((x, i) => <li key={x} className="grid grid-cols-[32px_1fr] text-[16px]"><span className="mono text-blue">0{i + 1}</span><span>{x}</span></li>)}
              </ol>
              <div className="mt-6 pt-5 border-t border-line grid sm:grid-cols-2 gap-5 text-[15px]">
                <div><p className="text-[12px] mono uppercase text-mute">End card</p><p className="mt-1 font-semibold">{b.end}</p></div>
                <div><p className="text-[12px] mono uppercase text-mute">Avoid</p><p className="mt-1">{b.avoid}</p></div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Ideas() {
  return (
    <section id="ideas" className="border-b border-line bg-[#FDCB2F]">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28">
        <Reveal>
          <p className="mono text-[12px] uppercase text-[#01109D]">04 · Product ideas</p>
          <h2 className="kin mt-4 text-[clamp(36px,5.2vw,70px)] max-w-[17ch]">Ideas from the stories your customers already tell.</h2>
          <p className="mt-5 text-[17px] text-ink/75 max-w-[62ch] leading-relaxed">petcube.com publishes stories like {STORIES.map((s) => `${s.pet}'s ${s.what}`).join(", ")}. Each one points at a feature that would make Care harder to cancel.</p>
        </Reveal>
        <ol className="mt-10 border-t border-ink/20">
          {IDEAS.map(([h, t], i) => (
            <Reveal key={h} delay={i * .05}>
              <li className="grid grid-cols-[44px_1fr] md:grid-cols-[80px_300px_1fr] gap-x-4 gap-y-1 py-6 border-b border-ink/20">
                <span className="mono text-[13px] text-[#01109D] pt-1">0{i + 1}</span>
                <h3 className="text-[21px] font-bold tracking-[-0.02em]">{h}</h3>
                <p className="col-start-2 md:col-start-3 text-[16px] text-ink/80 leading-relaxed">{t}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

const HOW = [
  ["Only their numbers", `Every number traces to petcube.com (read ${READ_ON}): ${CLAIMS.map((c) => c.value).join(", ")}. A test fails if an ad or page uses any other number.`],
  ["Only their stories", "The story ad retells a testimonial Petcube already publishes, with the real pet's and owner's names. Nothing about health outcomes beyond what the customer said."],
  ["Cut to what the feed shows", `Primary text stays under ${LIMITS.primary} characters and headlines under ${LIMITS.adHeadline}, so the hook is never behind "See more".`],
  ["Readable at speed", "Each video line gets enough time to read at 15 characters a second. If a beat is too short, the build fails rather than the viewer."],
];
function How() {
  return (
    <section className="border-b border-line">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-24">
        <Reveal><h2 className="kin text-[clamp(34px,4.6vw,60px)] max-w-[18ch]">Rules I held the set to.</h2></Reveal>
        <ol className="mt-10 border-t border-line">
          {HOW.map(([h, t], i) => (
            <Reveal key={h} delay={i * .04}>
              <li className="grid grid-cols-[44px_1fr] md:grid-cols-[80px_320px_1fr] gap-x-4 gap-y-1 py-6 border-b border-line">
                <span className="mono text-[13px] text-blue pt-1">0{i + 1}</span>
                <h3 className="text-[19px] font-semibold tracking-[-0.02em]">{h}</h3>
                <p className="col-start-2 md:col-start-3 text-[16px] text-mute leading-relaxed">{t}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

const ROLE = [
  ["I run paid ads", "Hands-on Meta and Google campaigns, so I judge a creative by the numbers it brings back, then write the next one from that."],
  ["I edit video myself", "Premiere Pro, CapCut, DaVinci and Google Flow. I know what's quick for an editor and what's a week of work, so my briefs are buildable. Portfolio: yatrimedia.com."],
  ["I sell to people", "Sales since 15 at Go Shoonya and 20,000+ one-to-one consultations. Hooks come from hearing what people worry about."],
  ["I build product", "The Jyotish app I built at Soul Yatri is used by 5,000 astrologers, so product ideas from me come with a sense of what's buildable."],
];
function Role() {
  return (
    <section id="me" className="border-b border-line bg-white">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28">
        <Reveal>
          <p className="mono text-[12px] uppercase text-blue">Why me</p>
          <h2 className="kin mt-4 text-[clamp(36px,5.2vw,70px)] max-w-[17ch]">Concept, brief, edit, numbers. One person.</h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-10">
          {ROLE.map(([h, t], i) => (
            <Reveal key={h} delay={i * .05} className="py-6 border-t border-line">
              <h3 className="text-[20px] font-semibold tracking-[-0.02em]">{h}</h3>
              <p className="mt-2 text-[16px] text-mute leading-relaxed">{t}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Final() {
  return (
    <section className="relative overflow-hidden bg-[#01109D] text-white grid-bg">
      <div className="pointer-events-none absolute top-[20%] left-[40%] w-[60%] h-[80%] rounded-full blur-[130px] bg-[rgba(253,203,47,.28)]" />
      <div className="relative max-w-[1320px] mx-auto px-5 md:px-8 py-24 md:py-32">
        <Reveal>
          <h2 className="kin text-[clamp(48px,8vw,112px)] max-w-[13ch]">Let me make next week's batch.</h2>
          <p className="mt-6 text-[18px] text-white/80 max-w-[58ch]">I'm Dhruv Paleja, 20, from Mumbai. I've applied for the remote Creative Strategist role by email, as your careers page asks. Any hours work for me, US time included, and I can join immediately.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="mailto:chindhru@gmail.com?subject=Creative%20Strategist" className="btn btn-p">chindhru@gmail.com <Arrow className="w-4 h-4" /></a>
            <a href={REPO} className="btn btn-line">The code</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <SmoothScroll />
      <div className="bg-[#1d1d1f] text-white text-[13px] text-center px-4 py-2.5 mono">Not Petcube's website or ads. A job sample by Dhruv Paleja for the Creative Strategist role.</div>
      <div className="sticky top-0 z-30 bg-[#f7f3ea]/90 backdrop-blur border-b border-line">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 h-14 flex items-center justify-between gap-3">
          <span className="text-[15px] font-semibold tracking-[-0.02em] whitespace-nowrap">Care ads <span className="hidden sm:inline text-mute font-normal">for Petcube</span></span>
          <nav className="flex items-center gap-5 text-[14px]">
            <a href="#statics" className="hidden sm:inline text-mute hover:text-ink">Statics</a>
            <a href="#video" className="hidden sm:inline text-mute hover:text-ink">Video</a>
            <a href="#briefs" className="hidden sm:inline text-mute hover:text-ink">Briefs</a>
            <a href="#ideas" className="hidden md:inline text-mute hover:text-ink">Ideas</a>
            <a href="#me" className="btn btn-p !py-2 whitespace-nowrap">About me</a>
          </nav>
        </div>
      </div>
      <main>
        <Hero />
        <Marquee />
        <Statics />
        <VideoSection />
        <Briefs />
        <Ideas />
        <How />
        <Role />
        <Final />
      </main>
      <footer className="max-w-[1320px] mx-auto px-5 md:px-8 py-8 mono text-[12px] text-mute">Made by Dhruv Paleja as a job sample. Not affiliated with Petcube. Claims, stories and screenshots are from petcube.com, read {READ_ON}.</footer>
    </>
  );
}
