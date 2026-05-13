import { useState, useEffect, useRef } from "react";
import {
  Truck, Cpu, Activity, Shield, Globe, ArrowRight, X, Menu,
  ChevronRight, Zap, Eye, Database, Cloud, Settings,
  TrendingUp, Navigation, CheckCircle, Signal, Monitor, Gauge,
  FileText, Bell, GitBranch, Crosshair, BarChart2, Package, Boxes,
  Layers, MapPin, Radio
} from "lucide-react";
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from "recharts";
import { SpeedInsights } from "@vercel/speed-insights/react";

// ── Brand tokens ───────────────────────────────────────────────────────────
const C = {
  navy: "#0F2044", navyDark: "#090E1F", navyMid: "#0D1C3B",
  orange: "#FF6B1A", gold: "#D4A843", silver: "#C8CDD6",
  white: "#F0EDE6", lightBg: "#E8E4DC",
};

// ── Global CSS ─────────────────────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;}
body{background:#090E1F;color:#F0EDE6;font-family:'Inter',sans-serif;overflow-x:hidden;}
::-webkit-scrollbar{width:3px;}
::-webkit-scrollbar-track{background:#090E1F;}
::-webkit-scrollbar-thumb{background:#FF6B1A;border-radius:2px;}
.bb{font-family:'Bebas Neue',sans-serif;letter-spacing:.03em;}
.mono{font-family:'JetBrains Mono',monospace;}

@keyframes floatY{0%,100%{transform:translateY(0);}50%{transform:translateY(-10px);}}
@keyframes fadeUp{from{opacity:0;transform:translateY(22px);}to{opacity:1;transform:translateY(0);}}
@keyframes nodePulse{0%,100%{opacity:.45;transform:scale(1);}50%{opacity:1;transform:scale(1.5);}}
@keyframes tickerMove{0%{transform:translateX(0);}100%{transform:translateX(-50%);}}
@keyframes glowPulse{0%,100%{box-shadow:0 0 8px rgba(255,107,26,.15);}50%{box-shadow:0 0 22px rgba(255,107,26,.55);}}
@keyframes shimmer{0%{opacity:.4;}50%{opacity:1;}100%{opacity:.4;}}

.fu{animation:fadeUp .75s ease forwards;}
.fu2{animation:fadeUp .75s .12s ease forwards;opacity:0;}
.fu3{animation:fadeUp .75s .24s ease forwards;opacity:0;}
.fu4{animation:fadeUp .75s .36s ease forwards;opacity:0;}
.float{animation:floatY 3.8s ease-in-out infinite;}
.blink{animation:nodePulse 2s ease-in-out infinite;}
.glow{animation:glowPulse 2.5s ease-in-out infinite;}

.card-hover{transition:transform .26s ease,box-shadow .26s ease,border-color .26s ease;cursor:pointer;}
.card-hover:hover{transform:translateY(-5px);box-shadow:0 18px 52px rgba(255,107,26,.15);border-color:rgba(255,107,26,.42)!important;}
.grid-bg{background-image:linear-gradient(rgba(200,205,214,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(200,205,214,.04) 1px,transparent 1px);background-size:48px 48px;}
.grad-text{background:linear-gradient(135deg,#FF6B1A,#D4A843);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.grad-text-inv{background:linear-gradient(135deg,#D4A843,#FF6B1A);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.nav-link{position:relative;transition:color .2s;}
.nav-link::after{content:'';position:absolute;bottom:-3px;left:0;width:0;height:1px;background:#FF6B1A;transition:width .2s;}
.nav-link:hover{color:#FF6B1A;}.nav-link:hover::after{width:100%;}
.product-icon{transition:transform .28s ease;}
.product-card:hover .product-icon{transform:scale(1.1) rotate(5deg);}
.btn-primary{background:#FF6B1A;color:#fff;border:none;cursor:pointer;transition:all .22s;font-family:'Inter',sans-serif;}
.btn-primary:hover{background:#e05810;box-shadow:0 8px 26px rgba(255,107,26,.38);}
.btn-outline{background:transparent;border:1px solid rgba(240,237,230,.2);color:#F0EDE6;cursor:pointer;transition:all .22s;font-family:'Inter',sans-serif;}
.btn-outline:hover{border-color:#FF6B1A;color:#FF6B1A;}
.btn-dark{background:transparent;border:1px solid rgba(15,32,68,.3);color:#0F2044;cursor:pointer;transition:all .22s;font-family:'Inter',sans-serif;}
.btn-dark:hover{background:#0F2044;color:#F0EDE6;}
.section-acc{width:44px;height:2px;background:linear-gradient(90deg,#FF6B1A,transparent);}
.section-acc-inv{width:44px;height:2px;background:linear-gradient(90deg,#0F2044,transparent);}
.ticker-wrap{overflow:hidden;white-space:nowrap;}
.ticker-inner{display:inline-flex;animation:tickerMove 30s linear infinite;}

/* Responsive breakpoints */
@media(max-width:1024px){
  .lap-stack{grid-template-columns:1fr!important;}
  .lap-2col{grid-template-columns:1fr 1fr!important;}
}
@media(max-width:768px){
  .mob-stack{grid-template-columns:1fr!important;}
  .mob-2col{grid-template-columns:1fr 1fr!important;}
  .mob-hide{display:none!important;}
  .mob-center{text-align:center!important;}
  .mob-jcenter{justify-content:center!important;}
  .mob-accCenter .section-acc,.mob-accCenter .section-acc-inv{margin:0 auto!important;}
  .mob-section{padding:68px 5%!important;}
}
@media(max-width:480px){
  .xs-stack{grid-template-columns:1fr!important;}
  .xs-section{padding:56px 5%!important;}
}
`;

// ── Custom hooks ───────────────────────────────────────────────────────────
const useIsMobile = () => {
  const [m, setM] = useState(typeof window !== "undefined" ? window.innerWidth < 768 : false);
  useEffect(() => {
    const fn = () => setM(window.innerWidth < 768);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return m;
};

// ── Primitive UI ───────────────────────────────────────────────────────────
const Btn = ({ children, variant = "primary", onClick, style }) => (
  <button onClick={onClick} className={`btn-${variant}`}
    style={{ padding: "12px 26px", borderRadius: 3, fontWeight: 600, fontSize: 14, letterSpacing: ".04em", lineHeight: 1, ...style }}>
    {children}
  </button>
);

const Tag = ({ label, color = C.orange, icon }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: `${color}12`, border: `1px solid ${color}36`, borderRadius: 2, padding: "5px 13px" }}>
    {icon && <span style={{ color }}>{icon}</span>}
    <span className="mono" style={{ fontSize: 11, color, letterSpacing: ".14em", textTransform: "uppercase" }}>{label}</span>
  </div>
);

const SectionHeader = ({ tag, title, subtitle, center, inv }) => {
  const tc = inv ? C.navy : C.white;
  const sc = inv ? "rgba(15,32,68,.62)" : C.silver;
  const oc = inv ? C.navy : C.orange;
  return (
    <div style={{ textAlign: center ? "center" : "left", marginBottom: 48 }}>
      <div className={center ? "" : (inv ? "mob-accCenter" : "mob-accCenter")}
        style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14, justifyContent: center ? "center" : "flex-start" }}>
        {!center && <div className={inv ? "section-acc-inv" : "section-acc"} />}
        <span className="mono" style={{ fontSize: 11, color: oc, letterSpacing: ".15em", textTransform: "uppercase" }}>{tag}</span>
      </div>
      <h2 className="bb" style={{ fontSize: "clamp(30px,4.2vw,54px)", lineHeight: 1.02, color: tc, marginBottom: 14 }}>{title}</h2>
      {subtitle && <p style={{ fontSize: "clamp(14px,1.3vw,16px)", color: sc, maxWidth: 540, margin: center ? "0 auto" : 0, lineHeight: 1.72 }}>{subtitle}</p>}
    </div>
  );
};

// ── Animated counter ───────────────────────────────────────────────────────
const Counter = ({ target, suffix = "", dur = 1800 }) => {
  const [v, setV] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const s = Date.now();
        const tick = () => { const p = Math.min((Date.now() - s) / dur, 1); setV(Math.floor(p * target)); if (p < 1) requestAnimationFrame(tick); };
        tick(); obs.disconnect();
      }
    }, { threshold: .3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target, dur]);
  return <span ref={ref} className="mono">{v}{suffix}</span>;
};

// ── Network canvas ─────────────────────────────────────────────────────────
const NetCanvas = ({ opacity = 1 }) => {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext("2d"); let raf;
    const resize = () => { cv.width = cv.offsetWidth; cv.height = cv.offsetHeight; };
    resize(); window.addEventListener("resize", resize);
    const pts = Array.from({ length: 36 }, () => ({
      x: Math.random() * cv.width, y: Math.random() * cv.height,
      vx: (Math.random() - .5) * .34, vy: (Math.random() - .5) * .34, s: Math.random() * 1.8 + .8,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      pts.forEach(p => { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > cv.width) p.vx *= -1; if (p.y < 0 || p.y > cv.height) p.vy *= -1; });
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        if (d < 150) { ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.strokeStyle = `rgba(255,107,26,${(1 - d / 150) * .14})`; ctx.lineWidth = .65; ctx.stroke(); }
      }
      pts.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2); ctx.fillStyle = "rgba(255,107,26,.52)"; ctx.fill(); });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", opacity }} />;
};

// ── Live ticker ────────────────────────────────────────────────────────────
const EVENTS = [
  "MH-12-AB-4421 · 82 km/h · Nagpur → Hyderabad · Fuel 61%",
  "DL-14-CD-7782 · GPS Lock · ETA 2h 14m · NH-44 On Route",
  "KA-01-EF-3310 · Idle Alert >15 min · Kurnool Bypass",
  "TN-07-GH-5543 · Harsh Brake Event · Clip Saved · 14:32:07",
  "UP-65-IJ-9901 · Fuel Refill +28L · Mathura Stop · Verified",
  "HR-55-OP-8810 · Route ETA +47 min · NH-58 Traffic Delay",
  "AP-09-MN-6634 · Geofence Exit · Pune Zone-A · 14:29:41",
  "RJ-14-KL-2256 · Maintenance Due · 500 km · Temp 89°C",
];
const Ticker = () => (
  <div style={{ background: "rgba(255,107,26,.06)", borderTop: "1px solid rgba(255,107,26,.13)", borderBottom: "1px solid rgba(255,107,26,.13)", padding: "10px 0", overflow: "hidden" }}>
    <div style={{ display: "flex", alignItems: "center" }}>
      <div className="mono" style={{ fontSize: 10, color: C.orange, letterSpacing: ".1em", padding: "0 18px", borderRight: "1px solid rgba(255,107,26,.28)", whiteSpace: "nowrap", flexShrink: 0 }}>▶ LIVE FLEET</div>
      <div className="ticker-wrap" style={{ flex: 1 }}>
        <div className="ticker-inner">
          {[...EVENTS, ...EVENTS].map((e, i) => (
            <span key={i} className="mono" style={{ fontSize: 11, color: C.silver, padding: "0 36px", letterSpacing: ".04em" }}>
              <span style={{ color: C.orange }}>◆</span> {e}
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// ══════════════════════════════════════════════════════════════════════════
// NAV
// ══════════════════════════════════════════════════════════════════════════
const Nav = ({ go, page }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isMobile = useIsMobile();
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h);
  }, []);
  const links = [
    { l: "Platform", p: "home" }, { l: "Freight", p: "freight" },
    { l: "Fleet SaaS", p: "fleet" }, { l: "GPS + IoT", p: "gps" },
    { l: "Aggregator", p: "aggregator" }, { l: "AI Intelligence", p: "ai" },
  ];
  return (
    <>
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: scrolled ? "rgba(9,14,31,.96)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? "1px solid rgba(255,107,26,.1)" : "none", transition: "all .28s", padding: "0 5%" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", height: 64, gap: 32 }}>
          <div onClick={() => { go("home"); setOpen(false); }} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 9, flexShrink: 0 }}>
            <div style={{ width: 29, height: 29, background: C.orange, borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span className="bb" style={{ fontSize: 16, color: "#fff" }}>TX</span>
            </div>
            <span className="bb" style={{ fontSize: 19, color: C.white, letterSpacing: ".1em" }}>TIVRAX</span>
          </div>
          {!isMobile && (
            <div style={{ display: "flex", gap: 26, flex: 1, justifyContent: "center" }}>
              {links.map(l => (
                <button key={l.p} className="nav-link" onClick={() => go(l.p)}
                  style={{ background: "none", border: "none", color: page === l.p ? C.orange : C.silver, fontSize: 13, fontWeight: 500, cursor: "pointer", padding: "4px 0" }}>{l.l}</button>
              ))}
            </div>
          )}
          <div style={{ marginLeft: isMobile ? "auto" : 0, display: "flex", gap: 10, alignItems: "center" }}>
            {!isMobile && <>
              <Btn variant="outline" style={{ padding: "8px 18px", fontSize: 12 }}>Login</Btn>
              <Btn style={{ padding: "8px 18px", fontSize: 12 }}>Book Demo</Btn>
            </>}
            {isMobile && (
              <button onClick={() => setOpen(!open)} style={{ background: "none", border: "none", color: C.white, cursor: "pointer", padding: 4, display: "flex" }}>
                {open ? <X size={22} /> : <Menu size={22} />}
              </button>
            )}
          </div>
        </div>
      </nav>
      {/* Mobile drawer */}
      {isMobile && open && (
        <div style={{ position: "fixed", inset: 0, zIndex: 99, background: "rgba(9,14,31,.98)", backdropFilter: "blur(24px)", display: "flex", flexDirection: "column", paddingTop: 78, paddingInline: "6%" }}>
          {links.map(l => (
            <button key={l.p} onClick={() => { go(l.p); setOpen(false); }}
              style={{ background: "none", border: "none", borderBottom: "1px solid rgba(200,205,214,.07)", color: page === l.p ? C.orange : C.white, fontSize: 26, fontFamily: "'Bebas Neue',sans-serif", letterSpacing: ".06em", cursor: "pointer", padding: "16px 0", textAlign: "left" }}>
              {l.l}
            </button>
          ))}
          <div style={{ marginTop: 28, display: "flex", gap: 12 }}>
            <Btn variant="outline" style={{ flex: 1, padding: "14px", fontSize: 14 }}>Login</Btn>
            <Btn style={{ flex: 1, padding: "14px", fontSize: 14 }}>Book Demo</Btn>
          </div>
        </div>
      )}
    </>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// HERO
// ══════════════════════════════════════════════════════════════════════════
const Hero = ({ go }) => {
  const isMobile = useIsMobile();
  const stats = [
    { l: "Live Fleets", v: 1240, s: "+" }, { l: "Route Coverage", v: 847, s: "K km" },
    { l: "Uptime", v: 99, s: ".7%" }, { l: "Events / Day", v: 4, s: "M+" },
  ];
  return (
    <section style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column", overflow: "hidden", background: C.navyDark }}>
      <NetCanvas />
      <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: .5 }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "32%", background: `linear-gradient(transparent, ${C.navyDark})` }} />
      <div style={{ flex: 1, position: "relative", maxWidth: 1280, margin: "0 auto", padding: isMobile ? "108px 6% 56px" : "128px 5% 68px", width: "100%" }}>
        <div className="fu" style={{ marginBottom: 26 }}>
          <Tag label="India's Logistics OS — Live" />
        </div>
        <h1 className="bb fu2" style={{ fontSize: "clamp(46px,6.8vw,100px)", lineHeight: .93, maxWidth: 840, marginBottom: 22 }}>
          India's Full-Stack<br />
          <span className="grad-text">Logistics Operating</span><br />
          System
        </h1>
        <p className="fu3" style={{ fontSize: "clamp(14px,1.4vw,17px)", color: C.silver, maxWidth: 560, lineHeight: 1.72, marginBottom: 38 }}>
          Fleet aggregation, real-time telemetry, SaaS infrastructure, and connected IoT systems — built as one unified operating system for India's logistics ecosystem.
        </p>
        <div className="fu4" style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 56 }}>
          <Btn style={{ padding: "13px 32px", fontSize: 14 }}>Book Demo <ArrowRight size={14} style={{ display: "inline", marginLeft: 6 }} /></Btn>
          <Btn variant="outline" onClick={() => go("fleet")} style={{ padding: "13px 32px", fontSize: 14 }}>Explore Platform</Btn>
        </div>
        <div className="mob-2col" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 18, maxWidth: 640 }}>
          {stats.map((s, i) => (
            <div key={i} style={{ borderTop: "1px solid rgba(255,107,26,.2)", paddingTop: 14 }}>
              <div className="bb" style={{ fontSize: "clamp(20px,2.6vw,34px)", color: C.white, marginBottom: 4 }}><Counter target={s.v} suffix={s.s} /></div>
              <div className="mono" style={{ fontSize: 10, color: C.silver, letterSpacing: ".07em", textTransform: "uppercase", lineHeight: 1.45 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Floating telemetry card — desktop */}
      {!isMobile && (
        <div className="float" style={{ position: "absolute", right: "5%", top: "26%", background: "rgba(13,28,59,.92)", border: "1px solid rgba(255,107,26,.2)", backdropFilter: "blur(20px)", borderRadius: 8, padding: 20, width: 224 }}>
          <div className="mono" style={{ fontSize: 10, color: C.orange, letterSpacing: ".12em", marginBottom: 13 }}>▶ LIVE TELEMETRY</div>
          {[["Truck MH-12-AB", "84 km/h", C.orange], ["Fuel Level", "62%", C.gold], ["Route ETA", "3h 22m", C.silver], ["GPS Signal", "Strong", "#4ade80"], ["Engine Temp", "91°C", C.silver]].map(([l, v, vc], i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 12 }}>
              <span style={{ color: C.silver }}>{l}</span>
              <span className="mono" style={{ color: vc, fontWeight: 600 }}>{v}</span>
            </div>
          ))}
        </div>
      )}
      <div style={{ position: "relative", zIndex: 2 }}><Ticker /></div>
    </section>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// TRUST STRIP
// ══════════════════════════════════════════════════════════════════════════
const TrustStrip = () => (
  <div style={{ background: C.navyMid, borderBottom: "1px solid rgba(255,107,26,.1)", padding: "15px 5%", overflowX: "auto" }}>
    <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20, minWidth: 600 }}>
      {[[<Cpu size={17} />, "AI-Powered Intelligence"], [<Eye size={17} />, "Real-Time Visibility"], [<Shield size={17} />, "AIS-140 Certified"], [<Radio size={17} />, "IoT-Ready Architecture"], [<Settings size={17} />, "Edge Computing"], [<Globe size={17} />, "Built for India"]].map(([icon, label], i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, color: C.silver, flexShrink: 0 }}>
          <span style={{ color: C.orange }}>{icon}</span>
          <span style={{ fontSize: 12, fontWeight: 500, whiteSpace: "nowrap" }}>{label}</span>
        </div>
      ))}
    </div>
  </div>
);

// ══════════════════════════════════════════════════════════════════════════
// ARCHITECTURE — SVG animated pipeline
// ══════════════════════════════════════════════════════════════════════════
const ArchSection = () => {
  const isMobile = useIsMobile();
  const metricsRow = [
    { k: "Telemetry Uptime", v: "99.7%", c: C.orange }, { k: "GPS Accuracy", v: "≤2.5m", c: C.gold },
    { k: "Sync Latency", v: "<1.8s", c: C.silver }, { k: "Events / Day", v: "4M+", c: C.orange },
  ];
  // Particle animation paths device→edge
  const dPaths = [
    "M 80,58 C 80,100 450,100 450,138", "M 220,58 C 220,100 450,100 450,138",
    "M 450,58 L 450,138", "M 680,58 C 680,100 450,100 450,138", "M 820,58 C 820,100 450,100 450,138",
  ];
  // prod→api paths
  const pPaths = [
    "M 450,318 C 450,352 80,352 80,362", "M 450,318 C 450,352 248,352 248,362",
    "M 450,318 L 450,362", "M 450,318 C 450,352 652,352 652,362", "M 450,318 C 450,352 820,352 820,362",
  ];
  const devices = [{ x: 80, l: "VEHICLES" }, { x: 220, l: "GPS" }, { x: 450, l: "DASHCAM" }, { x: 680, l: "OBD" }, { x: 820, l: "SIM" }];
  const products = [{ x: 80, l: "FREIGHT", c: C.orange }, { x: 248, l: "FLEET", c: C.gold }, { x: 450, l: "GPS+IoT", c: C.orange }, { x: 652, l: "AGGR", c: C.silver }, { x: 820, l: "AI", c: C.gold }];

  return (
    <section style={{ padding: isMobile ? "68px 5%" : "112px 5%", background: C.navyDark }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader tag="Platform Architecture" title="One Stack. Every Layer." subtitle="TivraX operates as a unified infrastructure OS — from edge IoT devices to enterprise analytics, every component connects into one intelligent system." center />
        <div style={{ background: C.navyMid, border: "1px solid rgba(255,107,26,.14)", borderRadius: 12, padding: isMobile ? "20px 10px" : "36px 40px", marginBottom: 28, overflow: "hidden" }}>
          <svg viewBox="0 0 900 430" width="100%" style={{ overflow: "visible", maxHeight: isMobile ? 260 : 400 }}>
            {/* Device → Edge paths */}
            {dPaths.map((d, i) => <path key={`dl${i}`} d={d} fill="none" stroke="rgba(255,107,26,.1)" strokeWidth="1" />)}
            {/* Edge → Cloud */}
            <path d="M 450,178 L 450,225" fill="none" stroke="rgba(212,168,67,.18)" strokeWidth="1" />
            {/* Cloud → Products */}
            {pPaths.map((d, i) => <path key={`pl${i}`} d={d} fill="none" stroke="rgba(255,107,26,.1)" strokeWidth="1" />)}
            {/* Products → API */}
            <path d="M 450,402 L 450,430" fill="none" stroke="rgba(200,205,214,.1)" strokeWidth="1" />

            {/* Animated particles device→edge */}
            {dPaths.map((d, i) => (
              <circle key={`dp${i}`} r="3" fill={C.orange} opacity=".8">
                <animateMotion dur={`${2.0 + i * .35}s`} repeatCount="indefinite" begin={`${i * .45}s`}>
                  <mpath href={`#dp${i}`} />
                </animateMotion>
                <animateMotion dur={`${2.0 + i * .35}s`} repeatCount="indefinite" begin={`${i * .45}s`} path={d} />
              </circle>
            ))}
            {/* Edge→Cloud particle */}
            <circle r="3.5" fill={C.gold} opacity=".85">
              <animateMotion dur="1.6s" repeatCount="indefinite" path="M 450,178 L 450,225" />
            </circle>
            {/* Prod→API particles */}
            {pPaths.map((d, i) => (
              <circle key={`pp${i}`} r="2.8" fill={C.gold} opacity=".7">
                <animateMotion dur={`${2.2 + i * .3}s`} repeatCount="indefinite" begin={`${i * .4}s`} path={d} />
              </circle>
            ))}

            {/* ── Layer labels ── */}
            <text x="450" y="12" textAnchor="middle" fill="rgba(200,205,214,.35)" fontSize="9" fontFamily="JetBrains Mono" letterSpacing="2">DEVICE LAYER</text>

            {/* Device boxes */}
            {!isMobile && devices.map((d, i) => (
              <g key={`db${i}`}>
                <rect x={d.x - 44} y={18} width="88" height="40" rx="3" fill="rgba(255,107,26,.07)" stroke="rgba(255,107,26,.32)" strokeWidth="1" />
                <text x={d.x} y="36" textAnchor="middle" fill={C.white} fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="600">{d.l}</text>
                <text x={d.x} y="48" textAnchor="middle" fill={C.silver} fontSize="7" fontFamily="JetBrains Mono">AIS-140</text>
              </g>
            ))}
            {isMobile && (
              <g>
                <rect x="180" y="18" width="540" height="40" rx="3" fill="rgba(255,107,26,.07)" stroke="rgba(255,107,26,.32)" strokeWidth="1" />
                <text x="450" y="38" textAnchor="middle" fill={C.white} fontSize="9" fontFamily="JetBrains Mono" fontWeight="600">GPS · DASHCAM · OBD · SIM · VEHICLES</text>
              </g>
            )}

            {/* Edge Gateway */}
            <rect x="190" y="138" width="520" height="40" rx="3" fill="rgba(212,168,67,.07)" stroke="rgba(212,168,67,.32)" strokeWidth="1" />
            <text x="450" y="155" textAnchor="middle" fill={C.gold} fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">EDGE TELEMETRY ENGINE</text>
            <text x="450" y="168" textAnchor="middle" fill={C.silver} fontSize="7.5" fontFamily="JetBrains Mono">Event Processing · Data Normalisation · &lt;2.5m Accuracy · 4G LTE</text>

            {/* Cloud */}
            <rect x="160" y="225" width="580" height="42" rx="3" fill="rgba(15,32,68,.75)" stroke={C.orange} strokeWidth="1.5" />
            <text x="450" y="243" textAnchor="middle" fill={C.orange} fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700">TIVRAX CLOUD INFRASTRUCTURE</text>
            <text x="450" y="258" textAnchor="middle" fill={C.silver} fontSize="7.5" fontFamily="JetBrains Mono">AI Engine · Fleet SaaS · Aggregator SaaS · Analytics · Real-Time APIs</text>

            {/* Product modules */}
            {products.map((p, i) => (
              <g key={`pm${i}`}>
                <rect x={p.x - 46} y={318 - (!isMobile ? 0 : 0)} width="92" height="38" rx="3" fill="rgba(9,14,31,.85)" stroke={`${p.c}48`} strokeWidth="1" />
                <text x={p.x} y="333" textAnchor="middle" fill={p.c} fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="600">{p.l}</text>
                <text x={p.x} y="347" textAnchor="middle" fill={C.silver} fontSize="7" fontFamily="JetBrains Mono">Module</text>
              </g>
            ))}

            {/* API Layer */}
            <rect x="200" y="400" width="500" height="30" rx="3" fill="rgba(200,205,214,.04)" stroke="rgba(200,205,214,.22)" strokeWidth="1" />
            <text x="450" y="414" textAnchor="middle" fill={C.silver} fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="600">ENTERPRISE API LAYER — ERP · WMS · Customer Portal · Integrations</text>
          </svg>
        </div>
        {/* Metrics row */}
        <div className="mob-2col xs-stack" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
          {metricsRow.map((m, i) => (
            <div key={i} style={{ background: C.navyMid, borderRadius: 6, padding: "16px 18px", borderLeft: `3px solid ${m.c}` }}>
              <div className="mono" style={{ fontSize: 10, color: C.silver, letterSpacing: ".07em", marginBottom: 4 }}>{m.k}</div>
              <div className="mono" style={{ fontSize: 17, color: m.c, fontWeight: 700 }}>{m.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// ABOUT — navy, split layout
// ══════════════════════════════════════════════════════════════════════════
const About = () => {
  const isMobile = useIsMobile();
  const pillars = [
    { n: "01", t: "Fragmented Ecosystem", d: "India's ₹20L Cr logistics sector runs across 12M+ trucks — 90% owned by operators with zero digital infrastructure." },
    { n: "02", t: "The Intelligence Gap", d: "Real-time visibility, predictive analytics, and operational intelligence remain inaccessible to most of India's freight network." },
    { n: "03", t: "The TivraX Layer", d: "We build the digital infrastructure layer — SaaS, IoT, and AI — connecting fragmented fleets into one intelligent operating system." },
  ];
  return (
    <section style={{ padding: isMobile ? "68px 5%" : "112px 5%", background: C.navy }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div className="lap-stack" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: isMobile ? 44 : 76, alignItems: "center" }}>
          <div>
            <SectionHeader tag="About TivraX" title="Digital Infrastructure for India's Logistics" subtitle="We are not a logistics company. We are the operating system that powers them — enabling fleet owners, aggregators, and enterprises to operate with intelligence, speed, and full visibility." />
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap", marginTop: 4 }}>
              {[["₹20L Cr", "Logistics Market", C.orange], ["12M+", "Trucks in India", C.gold], ["3%", "Currently Digitised", C.white]].map(([v, l, c], i) => (
                <div key={i}>
                  <div className="bb" style={{ fontSize: "clamp(28px,2.8vw,40px)", color: c }}>{v}</div>
                  <div style={{ fontSize: 12, color: C.silver }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {pillars.map((p, i) => (
              <div key={i} className="card-hover" style={{ background: C.navyMid, border: "1px solid rgba(200,205,214,.07)", borderRadius: 8, padding: "20px 22px", display: "flex", gap: 16 }}>
                <span className="bb" style={{ fontSize: 24, color: C.orange, minWidth: 30, lineHeight: 1, flexShrink: 0 }}>{p.n}</span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6, color: C.white }}>{p.t}</div>
                  <div style={{ fontSize: 13, color: C.silver, lineHeight: 1.65 }}>{p.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// OS STORY — dark, centered narrative
// ══════════════════════════════════════════════════════════════════════════
const OsStory = () => {
  const isMobile = useIsMobile();
  const steps = [
    { icon: <Truck size={20} />, t: "Freight Aggregation", d: "Centralised load matching, shipment tracking, and commission intelligence." },
    { icon: <Monitor size={20} />, t: "Fleet SaaS", d: "Live GPS, fuel analytics, maintenance alerts, and document vault." },
    { icon: <Cpu size={20} />, t: "GPS + Dashcam IoT", d: "AIS-140 hardware streaming telemetry and edge-triggered events." },
    { icon: <Database size={20} />, t: "Aggregator SaaS", d: "Enterprise control center — shipments, financials, customer portal." },
    { icon: <Zap size={20} />, t: "AI Intelligence", d: "Predictive analytics, anomaly detection, route optimisation." },
  ];
  return (
    <section style={{ background: C.navyDark, padding: isMobile ? "68px 5%" : "112px 5%", position: "relative", overflow: "hidden" }}>
      <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: .4 }} />
      <div style={{ position: "relative", maxWidth: 1280, margin: "0 auto", textAlign: "center" }}>
        <Tag label="Platform Ecosystem" />
        <h2 className="bb" style={{ fontSize: "clamp(30px,4.2vw,54px)", lineHeight: 1.02, margin: "16px 0 14px" }}>
          Every Product Becomes<br /><span className="grad-text">Smarter Together</span>
        </h2>
        <p style={{ fontSize: "clamp(13px,1.3vw,15px)", color: C.silver, maxWidth: 480, margin: "0 auto 48px", lineHeight: 1.72 }}>
          TivraX modules share a unified intelligence layer. The more of TivraX you run, the smarter your entire operation becomes.
        </p>
        <div className="mob-stack xs-stack" style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 12 }}>
          {steps.map((s, i) => (
            <div key={i} className="card-hover product-card" style={{ background: C.navyMid, border: "1px solid rgba(200,205,214,.08)", borderRadius: 10, padding: "24px 18px", textAlign: "center", position: "relative" }}>
              {i < steps.length - 1 && !isMobile && <div style={{ position: "absolute", right: -7, top: "50%", transform: "translateY(-50%)", zIndex: 1 }}><ChevronRight size={13} style={{ color: C.orange, opacity: .35 }} /></div>}
              <div className="product-icon" style={{ width: 50, height: 50, borderRadius: 8, background: "rgba(255,107,26,.09)", display: "flex", alignItems: "center", justifyContent: "center", color: C.orange, margin: "0 auto 16px" }}>{s.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.white, marginBottom: 7 }}>{s.t}</div>
              <div style={{ fontSize: 11, color: C.silver, lineHeight: 1.6 }}>{s.d}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 36, display: "flex", justifyContent: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "rgba(255,107,26,.07)", border: "1px solid rgba(255,107,26,.22)", borderRadius: 40, padding: "9px 22px" }}>
            <div className="blink" style={{ width: 7, height: 7, borderRadius: "50%", background: C.orange }} />
            <span className="mono" style={{ fontSize: 11, color: C.silver }}>Shared <span style={{ color: C.orange }}>TivraX Intelligence Layer</span> connects all five modules</span>
          </div>
        </div>
      </div>
    </section>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// BUILT FOR INDIA — warm white contrast section
// ══════════════════════════════════════════════════════════════════════════
const IndiaSection = () => {
  const isMobile = useIsMobile();
  const items = [
    { icon: <Truck size={17} />, t: "Small Fleet Reality", d: "85% of India's trucks are owned by operators with 1–5 vehicles. Global platforms don't serve them. TivraX does." },
    { icon: <Signal size={17} />, t: "Connectivity Challenges", d: "Tier-2 and Tier-3 highway networks have inconsistent 4G. TivraX is edge-first — local processing before cloud sync." },
    { icon: <Shield size={17} />, t: "AIS-140 Mandate", d: "Government-mandated telematics compliance creates a ₹2,000 Cr hardware and software opportunity. TivraX is compliant." },
    { icon: <MapPin size={17} />, t: "NH Corridor Digitisation", d: "NH-44, NH-48, NH-19 carry 60% of India's freight — operating with near-zero digital visibility. TivraX closes that gap." },
  ];
  return (
    <section style={{ padding: isMobile ? "68px 5%" : "112px 5%", background: C.white }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div className="lap-stack" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: isMobile ? 44 : 76, alignItems: "center" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <div className="section-acc-inv" />
              <span className="mono" style={{ fontSize: 11, color: C.navy, letterSpacing: ".15em", textTransform: "uppercase" }}>Built for India</span>
            </div>
            <h2 className="bb" style={{ fontSize: "clamp(30px,4.2vw,54px)", lineHeight: 1.02, color: C.navy, marginBottom: 14 }}>
              Infrastructure Built for<br /><span className="grad-text-inv">Indian Operational Realities</span>
            </h2>
            <p style={{ fontSize: "clamp(13px,1.3vw,15px)", color: "rgba(15,32,68,.65)", lineHeight: 1.75, marginBottom: 32, maxWidth: 460 }}>
              India's logistics ecosystem has unique operational challenges that global platforms don't understand. TivraX is designed around Indian roads, fleet structures, and India's regulatory environment.
            </p>
            <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
              {[["₹2L Cr+", "Freight Market"], ["NH-44", "Primary Corridor"], ["AIS-140", "Compliance Ready"]].map(([v, l], i) => (
                <div key={i} style={{ borderTop: `2px solid ${C.orange}`, paddingTop: 10 }}>
                  <div className="bb" style={{ fontSize: "clamp(22px,2.2vw,28px)", color: C.navy }}>{v}</div>
                  <div style={{ fontSize: 11, color: "rgba(15,32,68,.55)", marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
            {items.map((c, i) => (
              <div key={i} style={{ display: "flex", gap: 15, padding: "18px 20px", background: C.lightBg, borderRadius: 8, border: "1px solid rgba(15,32,68,.07)" }}>
                <div style={{ width: 40, height: 40, borderRadius: 7, background: "rgba(255,107,26,.09)", display: "flex", alignItems: "center", justifyContent: "center", color: C.orange, flexShrink: 0 }}>{c.icon}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: C.navy, marginBottom: 4 }}>{c.t}</div>
                  <div style={{ fontSize: 12, color: "rgba(15,32,68,.6)", lineHeight: 1.62 }}>{c.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// LIVE OPS DASHBOARD
// ══════════════════════════════════════════════════════════════════════════
const LiveOps = () => {
  const isMobile = useIsMobile();
  const [tick, setTick] = useState(0);
  useEffect(() => { const id = setInterval(() => setTick(t => t + 1), 3200); return () => clearInterval(id); }, []);
  const fleet = [
    { id: "MH-12-AB-4421", route: "Nagpur → Hyd", spd: 82, fuel: 61, status: "On Route" },
    { id: "DL-14-CD-7782", route: "Delhi → Jaipur", spd: 74, fuel: 45, status: "On Route" },
    { id: "KA-01-EF-3310", route: "BLR → Chennai", spd: 0, fuel: 78, status: "Idle Alert" },
    { id: "TN-07-GH-5543", route: "Chennai → Pune", spd: 91, fuel: 38, status: "Overspeed" },
    { id: "UP-65-IJ-9901", route: "LKO → Kanpur", spd: 68, fuel: 82, status: "On Route" },
  ];
  const sc = { "On Route": "#4ade80", "Idle Alert": C.gold, "Overspeed": "#ef4444" };
  const sparkData = Array.from({ length: 10 }, (_, i) => ({ t: i, v: 62 + Math.sin((i + tick) * .7) * 16 + Math.random() * 6 }));
  return (
    <section style={{ padding: isMobile ? "68px 5%" : "112px 5%", background: C.navy }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader tag="Live Operations" title={"Operational Intelligence.\nIn Real Time."} subtitle="Complete fleet visibility — not just location, but intelligence across every dimension of your operation." />
        <div className="lap-stack" style={{ display: "grid", gridTemplateColumns: "1.35fr 1fr", gap: 20, alignItems: "start" }}>
          {/* Fleet table */}
          <div style={{ background: C.navyMid, borderRadius: 12, border: "1px solid rgba(200,205,214,.07)", overflow: "hidden" }}>
            <div style={{ padding: "14px 22px", borderBottom: "1px solid rgba(200,205,214,.07)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: C.white }}>Fleet Status Board</span>
              <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <div className="blink" style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80" }} />
                <span className="mono" style={{ fontSize: 10, color: "#4ade80" }}>LIVE</span>
              </div>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 400 }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid rgba(200,205,214,.05)" }}>
                    {["Vehicle ID", "Route", "Speed", "Fuel", "Status"].map(h => (
                      <th key={h} style={{ padding: "9px 14px", textAlign: "left", fontSize: 9, color: C.silver, fontFamily: "JetBrains Mono", letterSpacing: ".08em", fontWeight: 500 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {fleet.map((f, i) => (
                    <tr key={i} style={{ borderBottom: "1px solid rgba(200,205,214,.04)" }}>
                      <td style={{ padding: "11px 14px" }}><span className="mono" style={{ fontSize: 11, color: C.white }}>{f.id}</span></td>
                      <td style={{ padding: "11px 14px" }}><span style={{ fontSize: 12, color: C.silver }}>{f.route}</span></td>
                      <td style={{ padding: "11px 14px" }}><span className="mono" style={{ fontSize: 11, color: C.orange }}>{f.spd} km/h</span></td>
                      <td style={{ padding: "11px 14px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                          <div style={{ width: 44, height: 3, background: "rgba(200,205,214,.1)", borderRadius: 2 }}>
                            <div style={{ width: `${f.fuel}%`, height: "100%", background: f.fuel < 40 ? "#ef4444" : C.gold, borderRadius: 2 }} />
                          </div>
                          <span className="mono" style={{ fontSize: 10, color: C.silver }}>{f.fuel}%</span>
                        </div>
                      </td>
                      <td style={{ padding: "11px 14px" }}>
                        <span style={{ fontSize: 10, color: sc[f.status], background: `${sc[f.status]}18`, padding: "3px 9px", borderRadius: 2, fontWeight: 600, fontFamily: "JetBrains Mono" }}>{f.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          {/* KPI sidebar */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ background: C.navyMid, borderRadius: 10, border: "1px solid rgba(200,205,214,.07)", padding: 18 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.white, marginBottom: 3 }}>Fleet Velocity — Live</div>
              <div className="mono" style={{ fontSize: 10, color: C.silver, marginBottom: 14 }}>Avg km/h across active fleet</div>
              <ResponsiveContainer width="100%" height={88}>
                <AreaChart data={sparkData}>
                  <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.orange} stopOpacity={.28} /><stop offset="95%" stopColor={C.orange} stopOpacity={0} /></linearGradient></defs>
                  <Area type="monotone" dataKey="v" stroke={C.orange} strokeWidth={2} fill="url(#sg)" dot={false} />
                  <Tooltip contentStyle={{ background: C.navyMid, border: "1px solid rgba(255,107,26,.28)", fontSize: 11, fontFamily: "JetBrains Mono" }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            {[["Active Vehicles", "5 / 5", C.orange], ["Alerts Active", "2 flagged", "#ef4444"], ["Avg Fuel Level", "60.8%", C.gold], ["GPS Lock", "100%", "#4ade80"]].map(([l, v, c], i) => (
              <div key={i} style={{ background: C.navyMid, borderRadius: 8, border: "1px solid rgba(200,205,214,.07)", padding: "13px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 12, color: C.silver }}>{l}</span>
                <span className="mono" style={{ fontSize: 13, color: c, fontWeight: 700 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// HARDWARE — navyDark, reversed split
// ══════════════════════════════════════════════════════════════════════════
const Hardware = () => {
  const isMobile = useIsMobile();
  const devices = [
    { icon: <Navigation size={18} />, l: "AIS-140 GPS Device", s: "4G LTE · GLONASS · Panic Button · Tamper Proof" },
    { icon: <Cpu size={18} />, l: "Smart Dashcam TX-CAM", s: "Full-HD 1080p · IR Night Vision · Edge AI Chip" },
    { icon: <Signal size={18} />, l: "Telemetry Module", s: "CAN Bus · OBD-II · Real-Time Event Streaming" },
    { icon: <Cloud size={18} />, l: "TivraX Cloud Gateway", s: "Edge → Cloud · Auto-Sync · AES-256 Encrypted" },
  ];
  return (
    <section style={{ padding: isMobile ? "68px 5%" : "112px 5%", background: C.navyDark }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div className="lap-stack" style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: isMobile ? 44 : 68, alignItems: "center" }}>
          <div>
            <SectionHeader tag="Hardware Ecosystem" title={"Connected Devices.\nIntelligent Fleet."} subtitle="TivraX hardware integrates at the vehicle layer and streams real-time data to our cloud for operational intelligence — all AIS-140 compliant." />
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {devices.map((d, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "15px 18px", background: C.navyMid, borderRadius: 8, border: "1px solid rgba(200,205,214,.06)" }}>
                  <div style={{ width: 40, height: 40, borderRadius: 7, background: "rgba(255,107,26,.09)", display: "flex", alignItems: "center", justifyContent: "center", color: C.orange, flexShrink: 0 }}>{d.icon}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: C.white }}>{d.l}</div>
                    <div className="mono" style={{ fontSize: 10, color: C.silver, marginTop: 2 }}>{d.s}</div>
                  </div>
                  <CheckCircle size={13} style={{ color: C.orange, marginLeft: "auto", flexShrink: 0 }} />
                </div>
              ))}
            </div>
          </div>
          {/* SVG Arch card */}
          <div style={{ background: C.navyMid, border: "1px solid rgba(255,107,26,.16)", borderRadius: 12, padding: isMobile ? 20 : 28 }}>
            <div className="mono" style={{ fontSize: 10, color: C.orange, letterSpacing: ".12em", marginBottom: 18 }}>HARDWARE → CLOUD PIPELINE</div>
            <svg width="100%" height="185" viewBox="0 0 360 185">
              {[55, 135, 215, 295].map((x, i) => (
                <g key={i}>
                  <rect x={x - 32} y={12} width="64" height="32" rx="3" fill="rgba(255,107,26,.07)" stroke="rgba(255,107,26,.32)" strokeWidth="1" />
                  <text x={x} y="26" textAnchor="middle" fill={C.silver} fontSize="7.5" fontFamily="JetBrains Mono">{["GPS", "CAM", "OBD-II", "SIM"][i]}</text>
                  <text x={x} y="37" textAnchor="middle" fill="rgba(200,205,214,.4)" fontSize="6.5" fontFamily="JetBrains Mono">{["TX-140", "TX-CAM", "CAN Bus", "4G LTE"][i]}</text>
                  <line x1={x} y1={44} x2={x} y2={76} stroke="rgba(255,107,26,.18)" strokeWidth="1" strokeDasharray="3 2" />
                  <circle r="2.5" fill={C.orange} opacity=".75"><animateMotion dur={`${1.5 + i * .28}s`} repeatCount="indefinite" begin={`${i * .36}s`} path={`M ${x},44 L ${x},76`} /></circle>
                  <line x1={x} y1={76} x2="180" y2={76} stroke="rgba(255,107,26,.09)" strokeWidth="1" />
                </g>
              ))}
              <rect x="88" y="76" width="184" height="32" rx="3" fill="rgba(212,168,67,.07)" stroke="rgba(212,168,67,.32)" strokeWidth="1" />
              <text x="180" y="90" textAnchor="middle" fill={C.gold} fontSize="8" fontFamily="JetBrains Mono" fontWeight="600">EDGE GATEWAY</text>
              <text x="180" y="101" textAnchor="middle" fill={C.silver} fontSize="6.5" fontFamily="JetBrains Mono">Event Processing · Normalisation</text>
              <line x1="180" y1="108" x2="180" y2="136" stroke="rgba(212,168,67,.28)" strokeWidth="1" strokeDasharray="3 2" />
              <circle r="2.5" fill={C.gold} opacity=".8"><animateMotion dur="1.45s" repeatCount="indefinite" path="M 180,108 L 180,136" /></circle>
              <rect x="65" y="136" width="230" height="34" rx="3" fill="rgba(15,32,68,.82)" stroke={C.orange} strokeWidth="1.5" />
              <text x="180" y="151" textAnchor="middle" fill={C.orange} fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">TIVRAX CLOUD</text>
              <text x="180" y="162" textAnchor="middle" fill={C.silver} fontSize="6.5" fontFamily="JetBrains Mono">AI · SaaS · Analytics · Real-Time APIs</text>
            </svg>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 14 }}>
              {[["Uptime SLA", "99.7%"], ["GPS Accuracy", "≤2.5m"], ["Sync Interval", "<30s"], ["AIS-140", "Compliant"]].map(([k, v], i) => (
                <div key={i} style={{ background: "rgba(255,107,26,.05)", borderRadius: 4, padding: "9px 13px" }}>
                  <div className="mono" style={{ fontSize: 9, color: C.silver }}>{k}</div>
                  <div className="mono" style={{ fontSize: 12, color: C.orange, fontWeight: 700 }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// GOVERNMENT — gradient bg
// ══════════════════════════════════════════════════════════════════════════
const Government = () => {
  const isMobile = useIsMobile();
  const items = [
    { icon: "🇮🇳", t: "Digital India", d: "Enabling last-mile fleet digitisation across NH corridors — aligned with India's national digital infrastructure mandate." },
    { icon: "🚀", t: "Startup India", d: "DPIIT-eligible logistics technology startup building innovation infrastructure for India's freight economy." },
    { icon: "🏭", t: "Make in India", d: "Hardware designed and deployed in India with local manufacturing partnerships and supply chain integration." },
    { icon: "⚡", t: "PM Gati Shakti", d: "Contributing to India's multimodal logistics data layer — fleet intelligence, route analytics, and NH corridor visibility." },
  ];
  return (
    <section style={{ padding: isMobile ? "68px 5%" : "112px 5%", background: `linear-gradient(180deg, ${C.navyDark} 0%, ${C.navyMid} 100%)` }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader tag="Government Alignment" title={"Infrastructure-Grade.\nPolicy-Aligned."} subtitle="TivraX is built in alignment with India's national logistics and technology policy frameworks." center />
        <div className="mob-2col xs-stack" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
          {items.map((it, i) => (
            <div key={i} className="card-hover" style={{ background: C.navyMid, border: "1px solid rgba(212,168,67,.13)", borderRadius: 10, padding: "28px 22px", textAlign: "center" }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{it.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.gold, marginBottom: 9 }}>{it.t}</div>
              <div style={{ fontSize: 12, color: C.silver, lineHeight: 1.65 }}>{it.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// IMPACT — navy grid bg
// ══════════════════════════════════════════════════════════════════════════
const Impact = () => {
  const isMobile = useIsMobile();
  const kpis = [
    { v: 40, s: "%", l: "Reduction in Operational Downtime", c: C.orange },
    { v: 3, s: "×", l: "Improvement in Fleet Visibility", c: C.gold },
    { v: 28, s: "%", l: "Fuel Cost Optimisation", c: C.silver },
    { v: 60, s: "%", l: "Faster Freight Coordination", c: C.orange },
  ];
  const chart = [
    { m: "Jan", b: 48, a: 72 }, { m: "Feb", b: 52, a: 81 }, { m: "Mar", b: 45, a: 85 },
    { m: "Apr", b: 60, a: 91 }, { m: "May", b: 55, a: 88 }, { m: "Jun", b: 58, a: 94 },
  ];
  return (
    <section className="grid-bg" style={{ padding: isMobile ? "68px 5%" : "112px 5%", background: C.navy }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader tag="Impact & Outcomes" title={"Measurable Results.\nOperational Scale."} center />
        <div className="mob-2col xs-stack" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 44 }}>
          {kpis.map((k, i) => (
            <div key={i} style={{ background: C.navyMid, borderRadius: 10, padding: isMobile ? "24px 18px" : "30px 22px", textAlign: "center", borderTop: `3px solid ${k.c}` }}>
              <div className="bb" style={{ fontSize: "clamp(40px,4.5vw,60px)", color: k.c, lineHeight: 1 }}><Counter target={k.v} suffix={k.s} dur={1600} /></div>
              <div style={{ fontSize: 12, color: C.silver, marginTop: 9, lineHeight: 1.5 }}>{k.l}</div>
            </div>
          ))}
        </div>
        <div style={{ background: C.navyMid, borderRadius: 12, padding: isMobile ? 18 : 28, border: "1px solid rgba(200,205,214,.06)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 22, flexWrap: "wrap", gap: 10 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.white }}>Fleet Operational Efficiency Score</div>
              <div style={{ fontSize: 11, color: C.silver, marginTop: 3 }}>Before vs. After TivraX — 6-month comparison</div>
            </div>
            <div style={{ display: "flex", gap: 14 }}>
              {[["Before", C.silver], ["After TivraX", C.orange]].map(([l, c], i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 18, height: 2, background: c, borderRadius: 1 }} />
                  <span style={{ fontSize: 11, color: C.silver }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={185}>
            <AreaChart data={chart}>
              <defs>
                <linearGradient id="gO" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.orange} stopOpacity={.26} /><stop offset="95%" stopColor={C.orange} stopOpacity={0} /></linearGradient>
                <linearGradient id="gS" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.silver} stopOpacity={.11} /><stop offset="95%" stopColor={C.silver} stopOpacity={0} /></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(200,205,214,.05)" />
              <XAxis dataKey="m" tick={{ fill: C.silver, fontSize: 11, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: C.silver, fontSize: 11, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: C.navyMid, border: "1px solid rgba(255,107,26,.28)", borderRadius: 5, fontSize: 11, fontFamily: "JetBrains Mono" }} />
              <Area type="monotone" dataKey="b" stroke={C.silver} strokeWidth={1.5} fill="url(#gS)" name="Before" />
              <Area type="monotone" dataKey="a" stroke={C.orange} strokeWidth={2} fill="url(#gO)" name="After TivraX" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// CTA
// ══════════════════════════════════════════════════════════════════════════
const CTA = () => {
  const isMobile = useIsMobile();
  return (
    <section style={{ position: "relative", padding: isMobile ? "88px 5%" : "132px 5%", background: C.navyDark, overflow: "hidden", textAlign: "center" }}>
      <NetCanvas opacity={.65} />
      <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: .32 }} />
      <div style={{ position: "relative" }}>
        <Tag label="The Future of India's Logistics" />
        <h2 className="bb" style={{ fontSize: "clamp(38px,6vw,82px)", color: C.white, lineHeight: .94, margin: "20px 0 16px" }}>
          The Infrastructure Layer<br />for <span className="grad-text">India's Logistics Future</span>
        </h2>
        <p style={{ fontSize: "clamp(14px,1.3vw,16px)", color: C.silver, maxWidth: 420, margin: "0 auto 40px", lineHeight: 1.72 }}>
          Join fleet owners, aggregators, and logistics enterprises building the future of India's logistics with TivraX.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Btn style={{ padding: "14px 34px", fontSize: 14 }}>Schedule Demo</Btn>
          <Btn variant="outline" style={{ padding: "14px 34px", fontSize: 14 }}>Partner With TivraX</Btn>
        </div>
      </div>
    </section>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// FOOTER
// ══════════════════════════════════════════════════════════════════════════
const Footer = ({ go }) => {
  const isMobile = useIsMobile();
  return (
    <footer style={{ background: C.navyDark, borderTop: "1px solid rgba(255,107,26,.08)", padding: isMobile ? "48px 5% 22px" : "60px 5% 26px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div className="mob-stack xs-stack" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: isMobile ? 28 : 44, marginBottom: 44 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 16 }}>
              <div style={{ width: 27, height: 27, background: C.orange, borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span className="bb" style={{ fontSize: 15, color: "#fff" }}>TX</span>
              </div>
              <span className="bb" style={{ fontSize: 18, color: C.white, letterSpacing: ".1em" }}>TIVRAX</span>
            </div>
            <p style={{ fontSize: 13, color: C.silver, lineHeight: 1.7, maxWidth: 250, marginBottom: 14 }}>India's Full-Stack Logistics Operating System. Fleet intelligence, SaaS infrastructure, and IoT hardware for India's next generation logistics ecosystem.</p>
            <div className="mono" style={{ fontSize: 11, color: C.silver, lineHeight: 1.8 }}>TivraX Technologies Pvt. Ltd.<br />Haryana, India — NH-44 Corridor</div>
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.white, marginBottom: 16, letterSpacing: ".08em", textTransform: "uppercase" }}>Platform</div>
            {[["Freight Aggregation", "freight"], ["Fleet SaaS", "fleet"], ["GPS + IoT", "gps"], ["Aggregator SaaS", "aggregator"], ["AI Intelligence", "ai"]].map(([l, p]) => (
              <div key={p} style={{ fontSize: 13, color: C.silver, marginBottom: 9, cursor: "pointer" }} onClick={() => go(p)}>{l}</div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.white, marginBottom: 16, letterSpacing: ".08em", textTransform: "uppercase" }}>Company</div>
            {["About", "Careers", "Press", "Blog", "Contact"].map(l => <div key={l} style={{ fontSize: 13, color: C.silver, marginBottom: 9, cursor: "pointer" }}>{l}</div>)}
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.white, marginBottom: 16, letterSpacing: ".08em", textTransform: "uppercase" }}>Newsletter</div>
            <p style={{ fontSize: 12, color: C.silver, marginBottom: 12, lineHeight: 1.6 }}>Logistics intelligence insights, weekly.</p>
            <input style={{ width: "100%", background: "rgba(255,255,255,.05)", border: "1px solid rgba(200,205,214,.13)", borderRadius: 3, padding: "9px 12px", color: C.white, fontSize: 12, fontFamily: "Inter", outline: "none", marginBottom: 9 }} placeholder="your@email.com" />
            <Btn style={{ width: "100%", padding: "9px", fontSize: 12 }}>Subscribe</Btn>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(200,205,214,.06)", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div className="mono" style={{ fontSize: 11, color: "rgba(200,205,214,.4)" }}>© 2025 TivraX Technologies Pvt. Ltd.</div>
          <div style={{ display: "flex", gap: 18 }}>{["Privacy", "Terms", "Cookies"].map(l => <span key={l} style={{ fontSize: 11, color: "rgba(200,205,214,.38)", cursor: "pointer" }}>{l}</span>)}</div>
          <div className="bb" style={{ fontSize: 13, color: C.orange, letterSpacing: ".14em" }}>MOVE INDIA FASTER</div>
        </div>
      </div>
    </footer>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// PRODUCT PAGES
// ══════════════════════════════════════════════════════════════════════════
const PageShell = ({ go, children }) => (
  <div style={{ fontFamily: "Inter, sans-serif", background: C.navy, color: C.white, minHeight: "100vh" }}>
    {children}<CTA /><Footer go={go} />
  </div>
);

const ProductHero = ({ tag, tagColor = C.orange, icon, headline, accentLine, desc, cta = "Request Access" }) => {
  const isMobile = useIsMobile();
  return (
    <section style={{ padding: isMobile ? "90px 5% 60px" : "108px 5% 76px", background: C.navyDark, position: "relative", overflow: "hidden" }}>
      <div className="grid-bg" style={{ position: "absolute", inset: 0 }} />
      <div style={{ position: "relative", maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ marginBottom: 24 }}>
          <Tag label={tag} color={tagColor} icon={icon} />
        </div>
        <h1 className="bb" style={{ fontSize: "clamp(42px,5.5vw,76px)", lineHeight: .93, marginBottom: 18, maxWidth: 760 }}>
          {headline}<br /><span style={{ color: tagColor }}>{accentLine}</span>
        </h1>
        <p style={{ fontSize: "clamp(14px,1.3vw,16px)", color: C.silver, maxWidth: 500, lineHeight: 1.72, marginBottom: 36 }}>{desc}</p>
        <Btn style={{ padding: "13px 32px", fontSize: 14 }}>{cta}</Btn>
      </div>
    </section>
  );
};

const FeatGrid = ({ features, ac = C.orange }) => {
  const isMobile = useIsMobile();
  return (
    <div className="mob-stack lap-2col" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 48 }}>
      {features.map((f, i) => (
        <div key={i} className="card-hover" style={{ background: C.navyMid, border: "1px solid rgba(200,205,214,.07)", borderRadius: 8, padding: 24 }}>
          <div style={{ color: ac, marginBottom: 13 }}>{f.icon}</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.white, marginBottom: 7 }}>{f.t}</div>
          <div style={{ fontSize: 13, color: C.silver, lineHeight: 1.65 }}>{f.d}</div>
        </div>
      ))}
    </div>
  );
};

const ChartCard = ({ title, sub, children }) => (
  <div style={{ background: C.navyMid, borderRadius: 12, padding: 26, border: "1px solid rgba(200,205,214,.06)" }}>
    <div style={{ fontSize: 14, fontWeight: 700, color: C.white, marginBottom: 3 }}>{title}</div>
    <div style={{ fontSize: 11, color: C.silver, marginBottom: 22 }}>{sub}</div>
    {children}
  </div>
);

// ── FREIGHT ──
const FreightPage = ({ go }) => {
  const data = [{ d: "Mon", loads: 42, matched: 38 }, { d: "Tue", loads: 55, matched: 51 }, { d: "Wed", loads: 48, matched: 44 }, { d: "Thu", loads: 63, matched: 60 }, { d: "Fri", loads: 72, matched: 68 }, { d: "Sat", loads: 58, matched: 55 }];
  return (
    <PageShell go={go}>
      <ProductHero tag="FREIGHT AGGREGATION" icon={<Truck size={13} />} headline="Digital Command Center" accentLine="for India's Freight" desc="Centralise freight operations, track every shipment in real time, and unlock full operational intelligence across your aggregation network." cta="Request Access" />
      <section style={{ padding: "80px 5%", background: C.navy }}><div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader tag="Capabilities" title={"Freight Intelligence\nAt Every Layer."} />
        <FeatGrid features={[
          { icon: <Monitor size={18} />, t: "Digital Load Board", d: "Centralised freight posting, bidding, and matching across verified fleet networks in real time." },
          { icon: <Eye size={18} />, t: "Shipment Visibility", d: "Live cargo tracking from origin to destination with ETA prediction and automated delay alerts." },
          { icon: <BarChart2 size={18} />, t: "Commission Analytics", d: "Full financial transparency — earnings, deductions, and commission breakdowns per shipment." },
          { icon: <Bell size={18} />, t: "Operational Alerts", d: "Automated notifications for route deviations, unplanned stops, and delivery confirmations." },
          { icon: <FileText size={18} />, t: "Digital POD", d: "Paperless proof-of-delivery with e-signature capture and instant automated confirmation." },
          { icon: <Shield size={18} />, t: "Compliance Layer", d: "E-Way bill integration, document verification, and regulatory compliance automation." },
        ]} />
        <ChartCard title="Weekly Load Matching" sub="Posted loads vs matched shipments — 6-day view">
          <ResponsiveContainer width="100%" height={190}><BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(200,205,214,.05)" />
            <XAxis dataKey="d" tick={{ fill: C.silver, fontSize: 11, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: C.silver, fontSize: 11, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: C.navyMid, border: "1px solid rgba(255,107,26,.28)", borderRadius: 5, fontSize: 11 }} />
            <Bar dataKey="loads" fill="rgba(200,205,214,.17)" radius={[3, 3, 0, 0]} name="Posted" />
            <Bar dataKey="matched" fill={C.orange} radius={[3, 3, 0, 0]} name="Matched" />
          </BarChart></ResponsiveContainer>
        </ChartCard>
      </div></section>
    </PageShell>
  );
};

// ── FLEET SaaS ──
const FleetPage = ({ go }) => {
  const d = [{ t: "06h", s: 0, f: 82 }, { t: "09h", s: 78, f: 74 }, { t: "12h", s: 86, f: 63 }, { t: "15h", s: 65, f: 55 }, { t: "18h", s: 82, f: 46 }, { t: "21h", s: 44, f: 40 }, { t: "23h", s: 0, f: 38 }];
  return (
    <PageShell go={go}>
      <ProductHero tag="FLEET MANAGEMENT SAAS" tagColor={C.gold} icon={<Monitor size={13} />} headline="Enterprise Fleet" accentLine="Intelligence Dashboard" desc="One dashboard. Every vehicle. Live tracking, fuel analytics, maintenance, document vault, and real-time KPIs — all in one enterprise system." cta="Start Free Trial" />
      <section style={{ padding: "80px 5%", background: C.navy }}><div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader tag="Features" title={"Complete Fleet Operations\nIntelligence."} />
        <FeatGrid ac={C.gold} features={[
          { icon: <Navigation size={18} />, t: "Live GPS Tracking", d: "Second-by-second vehicle positions on a live fleet map with full historical playback." },
          { icon: <Gauge size={18} />, t: "Fuel Analytics", d: "Consumption tracking, theft detection, and efficiency benchmarking by route and driver." },
          { icon: <Settings size={18} />, t: "Maintenance Scheduler", d: "Predictive service alerts, compliance tracking, and digital service history vault." },
          { icon: <FileText size={18} />, t: "Document Vault", d: "Digital RC, insurance, permits, and driver documents with automated expiry alerts." },
          { icon: <TrendingUp size={18} />, t: "Operational KPIs", d: "Fleet utilisation, idle time, trip efficiency, and performance dashboards per vehicle." },
          { icon: <Bell size={18} />, t: "Real-Time Alerts", d: "Geofence violations, harsh braking, overspeed, and idle alerts delivered instantly." },
        ]} />
        <ChartCard title="24h Vehicle Telemetry — MH-12-AB-4421" sub="Speed km/h (orange) and Fuel % (gold) over full day">
          <ResponsiveContainer width="100%" height={190}><LineChart data={d}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(200,205,214,.05)" />
            <XAxis dataKey="t" tick={{ fill: C.silver, fontSize: 11, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: C.silver, fontSize: 11, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: C.navyMid, border: "1px solid rgba(212,168,67,.28)", borderRadius: 5, fontSize: 11 }} />
            <Line type="monotone" dataKey="s" stroke={C.orange} strokeWidth={2} dot={false} name="Speed km/h" />
            <Line type="monotone" dataKey="f" stroke={C.gold} strokeWidth={2} dot={false} name="Fuel %" />
          </LineChart></ResponsiveContainer>
        </ChartCard>
      </div></section>
    </PageShell>
  );
};

// ── GPS + IoT ──
const GPSPage = ({ go }) => {
  const specs = [["Connectivity", "4G LTE + GPS + GLONASS"], ["Standard", "AIS-140 Compliant"], ["Position Accuracy", "≤2.5m CEP"], ["Update Rate", "1–30s configurable"], ["Panic Alert", "One-touch SOS"], ["Tamper Detection", "HW + SW"], ["Camera Resolution", "Full HD 1080p"], ["Night Vision", "IR + WDR"], ["Storage", "SD card + SIM cloud"], ["Event Triggers", "Brake · Speed · Shock"], ["Edge AI Chip", "Onboard inference"], ["Operating Temp", "-20°C to +70°C"]];
  return (
    <PageShell go={go}>
      <ProductHero tag="GPS + DASHCAM IOT HARDWARE" icon={<Cpu size={13} />} headline="Fleet-Grade IoT" accentLine="Built for India's Roads" desc="AIS-140 certified GPS hardware paired with edge-intelligent dashcams. From vehicle telematics to cloud-connected event intelligence — all in one ecosystem." cta="Get Hardware" />
      <section style={{ padding: "80px 5%", background: C.navy }}><div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader tag="Technical Specifications" title={"Enterprise Hardware.\nCertified for India."} />
        <div className="mob-2col xs-stack" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 11 }}>
          {specs.map(([k, v], i) => (
            <div key={i} style={{ background: C.navyMid, borderRadius: 6, padding: "15px 17px", border: "1px solid rgba(200,205,214,.06)" }}>
              <div className="mono" style={{ fontSize: 9, color: C.silver, letterSpacing: ".08em", marginBottom: 4 }}>{k}</div>
              <div style={{ fontSize: 13, color: C.white, fontWeight: 600 }}>{v}</div>
            </div>
          ))}
        </div>
      </div></section>
    </PageShell>
  );
};

// ── AGGREGATOR ──
const AggregatorPage = ({ go }) => {
  const d = [{ w: "W1", r: 42, s: 84 }, { w: "W2", r: 51, s: 102 }, { w: "W3", r: 48, s: 96 }, { w: "W4", r: 64, s: 128 }];
  return (
    <PageShell go={go}>
      <ProductHero tag="AGGREGATOR SAAS DASHBOARD" tagColor={C.silver} icon={<Database size={13} />} headline="Enterprise Control Center" accentLine="for Logistics Aggregators" desc="A Palantir-grade operational intelligence platform — shipment control, fleet coordination, financials, and customer portals in one unified system." cta="Request Enterprise Demo" />
      <section style={{ padding: "80px 5%", background: C.navy }}><div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader tag="Platform Modules" title={"Six Modules.\nOne Unified Platform."} />
        <FeatGrid features={[
          { icon: <Package size={18} />, t: "Shipment Management", d: "End-to-end lifecycle — booking, dispatch, tracking, and delivery confirmation." },
          { icon: <BarChart2 size={18} />, t: "Operational Analytics", d: "Business intelligence dashboards with custom KPIs, trend analysis, and reports." },
          { icon: <Boxes size={18} />, t: "Fleet Coordination", d: "Live fleet assignment, availability management, and route planning across your network." },
          { icon: <TrendingUp size={18} />, t: "Financial Visibility", d: "Revenue tracking, commission management, invoice generation, and payment status." },
          { icon: <Globe size={18} />, t: "Customer Portal", d: "White-label tracking portal your customers access for real-time shipment visibility." },
          { icon: <GitBranch size={18} />, t: "API Integrations", d: "Connect ERP, WMS, or third-party logistics software with TivraX's integration layer." },
        ]} />
        <ChartCard title="Monthly Aggregator Performance" sub="Weekly revenue index (orange) and shipment volume (gold)">
          <ResponsiveContainer width="100%" height={190}><BarChart data={d}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(200,205,214,.05)" />
            <XAxis dataKey="w" tick={{ fill: C.silver, fontSize: 11, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: C.silver, fontSize: 11, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: C.navyMid, border: "1px solid rgba(255,107,26,.28)", borderRadius: 5, fontSize: 11 }} />
            <Bar dataKey="r" fill={C.orange} radius={[3, 3, 0, 0]} name="Revenue Index" />
            <Bar dataKey="s" fill={C.gold} radius={[3, 3, 0, 0]} name="Shipments" />
          </BarChart></ResponsiveContainer>
        </ChartCard>
      </div></section>
    </PageShell>
  );
};

// ── AI INTELLIGENCE ──
const AIPage = ({ go }) => {
  const d = [{ t: "W1", p: 88, a: 85 }, { t: "W2", p: 92, a: 91 }, { t: "W3", p: 87, a: 84 }, { t: "W4", p: 95, a: 94 }, { t: "W5", p: 91, a: 89 }, { t: "W6", p: 97, a: 96 }];
  return (
    <PageShell go={go}>
      <ProductHero tag="AI FLEET INTELLIGENCE — PREVIEW" tagColor={C.gold} icon={<Zap size={13} />} headline="Predictive Intelligence" accentLine="for India's Freight Network" desc="TivraX AI layers machine learning and telematics intelligence on fleet data — predicting failures, optimising routes, and detecting anomalies before they cost you." cta="Join Waitlist" />
      <section style={{ padding: "80px 5%", background: C.navy }}><div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader tag="AI Capabilities" title={"Intelligent Systems.\nOperational Foresight."} />
        <FeatGrid ac={C.gold} features={[
          { icon: <Crosshair size={18} />, t: "Predictive Analytics", d: "Forecast delivery delays, maintenance needs, and demand patterns before they occur." },
          { icon: <Navigation size={18} />, t: "Route Optimisation", d: "AI-computed optimal routing based on traffic, weather, load, and historical performance." },
          { icon: <Activity size={18} />, t: "Anomaly Detection", d: "Real-time identification of route deviations, unusual stops, and behavioral anomalies." },
          { icon: <TrendingUp size={18} />, t: "Telematics Intelligence", d: "Driver scoring, fuel efficiency modeling, and predictive wear analysis at fleet scale." },
          { icon: <Eye size={18} />, t: "AI-Driven Visibility", d: "Intelligent shipment status prediction with confidence intervals and proactive alerts." },
          { icon: <Zap size={18} />, t: "Operational Forecasting", d: "Fleet capacity planning, demand forecasting, and resource allocation intelligence." },
        ]} />
        <div style={{ background: C.navyMid, borderRadius: 12, padding: 26, border: "1px solid rgba(212,168,67,.1)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 22, flexWrap: "wrap", gap: 10 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.white }}>AI Prediction Accuracy</div>
              <div style={{ fontSize: 11, color: C.silver, marginTop: 3 }}>Predicted on-time delivery vs actual outcomes — weekly</div>
            </div>
            <div className="mono" style={{ fontSize: 20, color: C.gold, fontWeight: 700 }}>96.4% <span style={{ fontSize: 12, color: C.silver, fontWeight: 400 }}>avg accuracy</span></div>
          </div>
          <ResponsiveContainer width="100%" height={190}><AreaChart data={d}>
            <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.gold} stopOpacity={.26} /><stop offset="95%" stopColor={C.gold} stopOpacity={0} /></linearGradient></defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(200,205,214,.05)" />
            <XAxis dataKey="t" tick={{ fill: C.silver, fontSize: 11, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: C.silver, fontSize: 11, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} domain={[80, 100]} />
            <Tooltip contentStyle={{ background: C.navyMid, border: "1px solid rgba(212,168,67,.28)", borderRadius: 5, fontSize: 11 }} />
            <Area type="monotone" dataKey="p" stroke={C.silver} strokeWidth={1.5} strokeDasharray="5 3" fill="none" name="Predicted" />
            <Area type="monotone" dataKey="a" stroke={C.gold} strokeWidth={2} fill="url(#ag)" name="Actual" />
          </AreaChart></ResponsiveContainer>
        </div>
      </div></section>
    </PageShell>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// HOME + ROOT
// ══════════════════════════════════════════════════════════════════════════
const HomePage = ({ go }) => (
  <>
    <Hero go={go} />
    <TrustStrip />
    <ArchSection />
    <About />
    <OsStory />
    <IndiaSection />
    <Hardware />
    <LiveOps />
    <Government />
    <Impact />
    <CTA />
    <Footer go={go} />
  </>
);

export default function App() {
  const [page, setPage] = useState("home");
  useEffect(() => {
    const s = document.createElement("style"); s.id = "tx-css"; s.textContent = CSS;
    document.head.appendChild(s);
    return () => { const el = document.getElementById("tx-css"); if (el) el.remove(); };
  }, []);
  const go = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: "instant" }); };
  const pages = { freight: FreightPage, fleet: FleetPage, gps: GPSPage, aggregator: AggregatorPage, ai: AIPage };
  const Page = pages[page];
  if (Page) return <><Nav go={go} page={page} /><Page go={go} /><SpeedInsights /></>;
  return (
    <div style={{ fontFamily: "Inter, sans-serif", background: C.navyDark, color: C.white }}>
      <Nav go={go} page={page} /><HomePage go={go} />
      <SpeedInsights />
    </div>
  );
}
