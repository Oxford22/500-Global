import { useState, useEffect, useRef } from "react";

const CSS = `
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{--ink:#0a0a0f;--paper:#fafaf8;--accent:#1a3a5c;--al:#2563eb;--gray:#6b7280;--gl:#9ca3af;--red:#c23616;--green:#0a8754;--gold:#b8860b;--purple:#7c3aed;
--serif:'DM Serif Display',Georgia,serif;--sans:'DM Sans',system-ui,sans-serif;--mono:'JetBrains Mono',monospace}
html{scroll-behavior:smooth}body{font-family:var(--sans);color:var(--ink);background:var(--paper);line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:hidden}
::selection{background:var(--al);color:#fff}
body::before{content:'';position:fixed;inset:0;opacity:.025;pointer-events:none;z-index:9999;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
@keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes slideR{from{width:0}to{width:100%}}
@keyframes pulse{0%,100%{opacity:.4}50%{opacity:1}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes glow{0%,100%{box-shadow:0 0 5px rgba(37,99,235,0.2)}50%{box-shadow:0 0 20px rgba(37,99,235,0.4)}}
@media(max-width:768px){.rg{grid-template-columns:1fr!important}.ht{font-size:30px!important}.nl{display:none!important}section{padding:40px 20px!important}}
`;

function useInView(opts = {}) {
  const r = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setV(true);
    }, { threshold: .08, ...opts });
    if (r.current) o.observe(r.current);
    return () => o.disconnect();
  }, []);
  return [r, v];
}

function FadeIn({ children, delay = 0, className = "", style = {} }) {
  const [r, v] = useInView();
  return (
    <div ref={r} className={className} style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(28px)", transition: `all .7s cubic-bezier(.22,1,.36,1) ${delay}ms`, ...style }}>
      {children}
    </div>
  );
}

function Tip({ children, text }) {
  const [s, setS] = useState(false);
  return (
    <span style={{ position: "relative", cursor: "help" }} onMouseEnter={() => setS(true)} onMouseLeave={() => setS(false)}>
      {children}
      {s && <span style={{ position: "absolute", bottom: "120%", left: "50%", transform: "translateX(-50%)", background: "#1e293b", color: "#fff", padding: "6px 12px", borderRadius: 8, fontSize: 12, whiteSpace: "nowrap", zIndex: 50, animation: "fadeIn .2s", boxShadow: "0 4px 12px rgba(0,0,0,.2)" }}>{text}</span>}
    </span>
  );
}

const NAV = [["hero", "Top"], ["fluency", "Fluency"], ["shift", "Shift"], ["stones", "5 Stones"], ["map", "Stack"], ["venn", "Venn"], ["thesis", "Thesis"], ["matchups", "Matchups"], ["timeline", "Timeline"], ["video", "Video"], ["questions", "Questions"], ["appendix", "Appendix"]];

function Nav() {
  const [pct, setPct] = useState(0);
  const [act, setAct] = useState("");
  const [sc, setSc] = useState(false);
  useEffect(() => {
    const fn = () => {
      const h = document.documentElement;
      setPct((h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100);
      setSc(window.scrollY > 50);
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  useEffect(() => {
    const o = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) setAct(e.target.id); });
    }, { threshold: .3, rootMargin: "-20% 0px -60% 0px" });
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) o.observe(el); });
    return () => o.disconnect();
  }, []);
  return (
    <>
      <div style={{ position: "fixed", top: 0, left: 0, height: 3, background: "linear-gradient(90deg,#1a3a5c,#2563eb,#7c3aed)", width: `${pct}%`, zIndex: 1001, transition: "width 30ms" }} />
      <nav style={{ position: "fixed", top: 3, left: 0, right: 0, zIndex: 1000, padding: sc ? "8px 28px" : "14px 28px", backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)", background: sc ? "rgba(250,250,248,.95)" : "rgba(250,250,248,.8)", borderBottom: "1px solid rgba(0,0,0,.04)", display: "flex", justifyContent: "space-between", alignItems: "center", transition: "all .3s", boxShadow: sc ? "0 1px 12px rgba(0,0,0,.04)" : "none" }}>
        <a href="#hero" style={{ fontFamily: "var(--serif)", fontSize: 16, color: "var(--accent)", textDecoration: "none" }}>William — 500 Global</a>
        <div className="nl" style={{ display: "flex", gap: 6 }}>
          {NAV.slice(1).map(([id, l]) => (
            <a key={id} href={`#${id}`} style={{ fontSize: 10, fontWeight: act === id ? 700 : 500, padding: "4px 10px", borderRadius: 100, color: act === id ? "#fff" : "var(--gray)", background: act === id ? "var(--accent)" : "transparent", textDecoration: "none", textTransform: "uppercase", letterSpacing: 1.5, transition: "all .2s" }}>{l}</a>
          ))}
        </div>
      </nav>
    </>
  );
}

function Hero() {
  const [typed, setTyped] = useState("");
  const full = "Infrastructure Layer";
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      if (i <= full.length) { setTyped(full.slice(0, i)); i++; } else clearInterval(id);
    }, 60);
    return () => clearInterval(id);
  }, []);
  return (
    <section id="hero" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "120px 48px 80px", maxWidth: 1100, margin: "0 auto", position: "relative" }}>
      <div style={{ position: "absolute", top: "10%", right: "-5%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,rgba(37,99,235,.06),transparent 70%)", pointerEvents: "none" }} />
      <FadeIn delay={100}><div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 3, color: "var(--al)", marginBottom: 20 }}>500 Global — Investment Associate Assessment</div></FadeIn>
      <FadeIn delay={300}><h1 className="ht" style={{ fontFamily: "var(--serif)", fontSize: 52, lineHeight: 1.08, color: "var(--ink)", maxWidth: 900, letterSpacing: -2 }}>Vertical AI Agents: The <em style={{ fontStyle: "italic", color: "var(--accent)" }}>{typed}<span style={{ animation: typed.length < full.length ? "pulse 1s infinite" : "none", borderRight: typed.length < full.length ? "2px solid var(--accent)" : "none" }} /></em> Beneath the $50B Opportunity</h1></FadeIn>
      <FadeIn delay={500}><p style={{ fontSize: 18, color: "var(--gray)", maxWidth: 620, marginTop: 28, lineHeight: 1.75, fontWeight: 300 }}>A Seed-stage thesis on the three missing primitives — communication, payments, governance — that agents need to act autonomously.</p></FadeIn>
      <FadeIn delay={700}>
        <div style={{ display: "flex", gap: 32, marginTop: 44, flexWrap: "wrap" }}>
          {[["Market 2025", "$7.8B", "var(--al)"], ["By 2030", "$52.6B", "var(--purple)"], ["CAGR", "41%", "var(--green)"], ["Agentic Commerce", "$1.7T TAM", "var(--red)"]].map(([l, v, c]) => (
            <div key={l}>
              <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: 2, color: "var(--gl)", fontWeight: 600 }}>{l}</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: c, fontFamily: "var(--mono)", marginTop: 4 }}>{v}</div>
            </div>
          ))}
        </div>
      </FadeIn>
      <FadeIn delay={900}>
        <div style={{ marginTop: 56, display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 40, height: 1, background: "var(--gl)", position: "relative", overflow: "hidden" }}><div style={{ position: "absolute", inset: 0, background: "var(--accent)", animation: "slideR 2s infinite" }} /></div>
          <span style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 2, color: "var(--gl)", fontWeight: 500 }}>Scroll to explore</span>
        </div>
      </FadeIn>
    </section>
  );
}

const TOOLS = [
  { name: "Claude Opus 4.6", sub: "Extended Thinking", role: "Primary Reasoning", freq: "30+ hrs/wk", color: "#6366f1", desc: "Extended thinking enables multi-step analysis across 50+ sources in a single pass. Adversarial stress-testing with explicit uncertainty quantification.", how: "Prompted: \"Frame this as a bear-case investor. What are the four strongest reasons this fails?\" Extended thinking reasons across the full landscape." },
  { name: "Claude Code", sub: "Agentic Coding", role: "Technical Validation", freq: "Daily builds", color: "#8b5cf6", desc: "Full-stack prototypes from terminal. Validates startup architecture claims by building working implementations.", how: "Built a working MCP integration in <3 hours to test developer experience claims firsthand." },
  { name: "n8n", sub: "Workflow Automation", role: "DD Pipelines", freq: "Always on", color: "#2563eb", desc: "Chains Firecrawl scraping → LLM analysis → structured extraction into repeatable DD workflows.", how: "Pipeline monitors Crunchbase, job boards, GitHub — surfacing headcount spikes before TechCrunch." },
  { name: "Manus", sub: "AI Agent", role: "Autonomous Research", freq: "Weekly", color: "#0891b2", desc: "Complex multi-step research: competitive mapping, regulatory analysis, market sizing — autonomously.", how: "Delegated regulatory analysis across 3 jurisdictions and competitive mapping of 50+ companies." },
  { name: "Firecrawl", sub: "Web→LLM", role: "Competitive Intel", freq: "Every DD", color: "#dc2626", desc: "Converts any website into LLM-ready data. Scrapes pricing, docs, jobs, changelogs across competitive sets.", how: "Built automated CI that scrapes entire market web presence, feeding n8n pipelines." },
  { name: "Vercel", sub: "Deployment", role: "Ship Artifacts", freq: "Every output", color: "#0a0a0f", desc: "Instant deployment of interactive research. Not PDFs — living documents. This site runs on Vercel.", how: "This website was built and deployed in a single session as the assessment deliverable." },
  { name: "LlamaIndex", sub: "RAG Infra", role: "Pattern Extraction", freq: "Thesis work", color: "#0a8754", desc: "RAG over 200+ VC investment memos to extract pattern-matched thesis frameworks.", how: "Surfaced recurring patterns: protocol-level positioning, domain founders, multi-platform neutrality." },
];

function ToolsSection() {
  const [sel, setSel] = useState(null);
  const t = sel !== null ? TOOLS[sel] : null;
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(130px,1fr))", gap: 10 }}>
        {TOOLS.map((tool, i) => (
          <div key={i} onClick={() => setSel(sel === i ? null : i)} style={{ background: sel === i ? tool.color : "#fff", borderRadius: 12, padding: 14, cursor: "pointer", border: sel === i ? `2px solid ${tool.color}` : "1px solid #e5e7eb", transition: "all .3s", transform: sel === i ? "scale(1.03)" : "none", boxShadow: sel === i ? `0 8px 30px ${tool.color}25` : "0 1px 4px rgba(0,0,0,.04)" }}>
            <div style={{ fontFamily: "var(--serif)", fontSize: 14, color: sel === i ? "#fff" : "var(--ink)", marginBottom: 2 }}>{tool.name}</div>
            <div style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: 1, color: sel === i ? "rgba(255,255,255,.7)" : tool.color, fontWeight: 700 }}>{tool.role}</div>
            <div style={{ marginTop: 6, fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 100, display: "inline-block", background: sel === i ? "rgba(255,255,255,.2)" : `${tool.color}10`, color: sel === i ? "#fff" : tool.color }}>{tool.freq}</div>
          </div>
        ))}
      </div>
      {t && (
        <div style={{ marginTop: 20, background: "#fff", borderRadius: 16, padding: 28, border: `2px solid ${t.color}15`, boxShadow: `0 8px 40px ${t.color}08`, animation: "fadeUp .4s ease" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: t.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 14, fontWeight: 700, fontFamily: "var(--mono)" }}>{sel + 1}</div>
            <div><div style={{ fontFamily: "var(--serif)", fontSize: 20 }}>{t.name} <span style={{ fontSize: 14, color: "var(--gray)", fontFamily: "var(--sans)" }}>{t.sub}</span></div></div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="rg">
            <div style={{ background: "#f9fafb", borderRadius: 10, padding: 18 }}>
              <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: t.color, marginBottom: 8 }}>What it does</div>
              <p style={{ fontSize: 13, color: "var(--gray)", lineHeight: 1.7 }}>{t.desc}</p>
            </div>
            <div style={{ background: `${t.color}06`, borderRadius: 10, padding: 18, border: `1px solid ${t.color}12` }}>
              <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: t.color, marginBottom: 8 }}>How I used it</div>
              <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.7 }}>{t.how}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Pipeline() {
  const [a, setA] = useState(null);
  const steps = [
    { t: "Firecrawl", d: "Scrape competitive landscape", c: "#dc2626", i: "\u{1F525}" },
    { t: "n8n", d: "Orchestrate \u2192 structured data", c: "#2563eb", i: "\u26A1" },
    { t: "LlamaIndex", d: "Index + competitor data", c: "#0a8754", i: "\u{1F5C2}" },
    { t: "Claude 4.6", d: "Adversarial analysis", c: "#6366f1", i: "\u{1F9E0}" },
    { t: "Claude Code", d: "Validate with prototypes", c: "#8b5cf6", i: "\u2328\uFE0F" },
    { t: "Vercel", d: "Deploy interactive artifact", c: "#0a0a0f", i: "\u{1F680}" },
  ];
  return (
    <div style={{ background: "#0a0a0f", borderRadius: 20, padding: 36, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "-20%", right: "-10%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle,rgba(37,99,235,.1),transparent 70%)" }} />
      <div style={{ position: "relative" }}>
        <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, color: "#60a5fa", marginBottom: 6 }}>Automated Due Diligence Pipeline</div>
        <h3 style={{ fontFamily: "var(--serif)", fontSize: 22, color: "#fff", marginBottom: 4 }}>Full DD in under 4 hours</h3>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,.5)", marginBottom: 24 }}>Click each step</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {steps.map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div onClick={() => setA(a === i ? null : i)} style={{ background: a === i ? s.c : "rgba(255,255,255,.08)", border: `1px solid ${a === i ? s.c : "rgba(255,255,255,.1)"}`, borderRadius: 12, padding: "12px 16px", cursor: "pointer", transition: "all .3s", transform: a === i ? "scale(1.05)" : "none", boxShadow: a === i ? `0 4px 20px ${s.c}40` : "none" }}>
                <div style={{ fontSize: 16, marginBottom: 2 }}>{s.i}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#fff" }}>{s.t}</div>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,.5)" }}>{s.d}</div>
              </div>
              {i < steps.length - 1 && <span style={{ color: "rgba(255,255,255,.25)", fontSize: 18 }}>{"\u2192"}</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const SHIFT_CARDS = [
  { title: "From SaaS to Labor Replacement", icon: "\u{1F4B0}", color: "#2563eb", text: "AI agents don\u2019t sell software seats, they sell labor outcomes. A $400/hr associate\u2019s work becomes a $0.04 API call. The market isn\u2019t software ($450B) \u2014 it\u2019s labor ($10.5T knowledge work). 23x TAM expansion.", stat: "23x", statLabel: "TAM expansion" },
  { title: "The Diffusion Lag", icon: "\u26A1", color: "#7c3aed", text: "Model providers keep resetting the bar. Every 6 months, what was cutting-edge becomes commodity. Application builders can\u2019t cement moats. Infrastructure that abstracts away model churn is the durable layer. This is why we invest in primitives, not applications.", stat: "6mo", statLabel: "Commodity cycle" },
  { title: "Scaling Laws Hold", icon: "\u{1F4C8}", color: "#0a8754", text: "Inference costs dropping 10x/year. Context windows: 4K \u2192 2M tokens. 46% of code now AI-generated. The exponential function continues. If scaling laws hold, everything else follows \u2014 the only question is timing, not direction.", stat: "10x", statLabel: "Cost drop/year" },
];

function TechnicalShift() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }} className="rg">
      {SHIFT_CARDS.map((card, i) => (
        <FadeIn key={i} delay={i * 120}>
          <div style={{ background: "#fff", borderRadius: 16, padding: 28, border: "1px solid #e5e7eb", position: "relative", overflow: "hidden", transition: "all .3s", cursor: "default", height: "100%" }} onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 40px ${card.color}12`; }} onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
            <div style={{ position: "absolute", top: 16, right: 20, fontSize: 36, opacity: 0.08 }}>{card.icon}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: `${card.color}10`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{card.icon}</div>
              <h4 style={{ fontFamily: "var(--serif)", fontSize: 17, color: "var(--ink)", lineHeight: 1.3 }}>{card.title}</h4>
            </div>
            <p style={{ fontSize: 13, color: "var(--gray)", lineHeight: 1.75, marginBottom: 18 }}>{card.text}</p>
            <div style={{ borderTop: "1px solid #f1f5f9", paddingTop: 14, display: "flex", alignItems: "baseline", gap: 8 }}>
              <span style={{ fontFamily: "var(--mono)", fontSize: 26, fontWeight: 700, color: card.color }}>{card.stat}</span>
              <span style={{ fontSize: 11, color: "var(--gl)", textTransform: "uppercase", letterSpacing: 1 }}>{card.statLabel}</span>
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}

const STONES = [
  { name: "Open Source", color: "#2563eb", weapon: "Weaponized commoditization", desc: "Collapses what Goliaths spent billions building. Give away the standard, own the layer above.", examples: ["MCP \u2192 Linux Foundation", "Meta Llama undermines OpenAI", "DeepSeek collapses compute value"], startup: "Open protocol + monetized governance.", picks: "Skyfire\u2019s KYAPay \u2014 open protocol, monetize control plane." },
  { name: "Data", color: "#0a8754", weapon: "Proprietary flywheels", desc: "Can\u2019t be open-sourced or replicated. Hides in crevices Goliath can\u2019t reach.", examples: ["Alaffia: claims data = $100M saved", "Skyfire: agent tx = training data", "Foundation Capital \u2018decision traces\u2019"], startup: "Encode 95th-percentile edge cases.", picks: "Wayfound cross-client benchmarking = unique data moat." },
  { name: "Regulatory", color: "#b8860b", weapon: "Legal bottlenecks", desc: "Where law mandates compliance that can\u2019t be bought through.", examples: ["HIPAA = 6-12mo head start", "SOC 2 blocks fast-followers", "Denki automates financial auditing"], startup: "Compliance isn\u2019t cost \u2014 it\u2019s a moat.", picks: "Agent identity (KYA) is regulatory inevitability \u2014 Skyfire builds first." },
  { name: "Community", color: "#7c3aed", weapon: "Trust and culture", desc: "Too slow, too weird, too human for Goliaths to fake.", examples: ["MCP: 10K+ community servers", "Cursor: dev love \u2192 $29B", "Figma survived Google via plugins"], startup: "Communities compound faster than enterprise sales.", picks: "C&C\u2019s ATXP developer adoption is the moat." },
  { name: "Significance", color: "#dc2626", weapon: "Mission as recruiting", desc: "Attracts believers when you can\u2019t match comp.", examples: ["Hippocratic: healthcare mission", "Anthropic: safety mission", "C&C: \u2018economic layer for agents\u2019"], startup: "Missionaries, not mercenaries.", picks: "All picks have founder-market fit: ex-Ripple, ex-Stripe, enterprise-native." },
];

function StonesSection() {
  const [a, setA] = useState(null);
  const s = a !== null ? STONES[a] : null;
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 28 }}>
        <div style={{ display: "flex", gap: 0, background: "#f1f5f9", borderRadius: 16, padding: 4, flexWrap: "wrap" }}>
          {STONES.map((st, i) => (
            <button key={i} onClick={() => setA(a === i ? null : i)} style={{ padding: "12px 20px", borderRadius: 12, border: "none", background: a === i ? st.color : "transparent", cursor: "pointer", transition: "all .3s", fontFamily: "var(--serif)", fontSize: 15, color: a === i ? "#fff" : "#6b7280" }}>{st.name}</button>
          ))}
        </div>
      </div>
      {s ? (
        <div style={{ animation: "fadeUp .4s ease" }}>
          <div style={{ background: `linear-gradient(135deg,${s.color},${s.color}dd)`, borderRadius: 20, padding: 36, color: "#fff", marginBottom: 16, position: "relative" }}>
            <div style={{ position: "absolute", right: 30, top: 20, fontSize: 48, fontFamily: "var(--serif)", opacity: .15 }}>{a + 1}</div>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, opacity: .7, marginBottom: 4 }}>{s.weapon}</div>
            <h3 style={{ fontFamily: "var(--serif)", fontSize: 28, marginBottom: 10 }}>Stone {a + 1}: {s.name}</h3>
            <p style={{ fontSize: 15, lineHeight: 1.7, opacity: .9, maxWidth: 600 }}>{s.desc}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }} className="rg">
            <div style={{ background: "#fff", borderRadius: 12, padding: 20, border: "1px solid #e5e7eb" }}>
              <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: s.color, marginBottom: 10 }}>Examples</div>
              {s.examples.map((ex, j) => <div key={j} style={{ fontSize: 13, color: "#374151", lineHeight: 1.65, marginBottom: 6, paddingLeft: 14, position: "relative" }}><span style={{ position: "absolute", left: 0, color: s.color }}>{"\u2192"}</span>{ex}</div>)}
            </div>
            <div style={{ background: `${s.color}06`, borderRadius: 12, padding: 20, border: `1px solid ${s.color}15` }}>
              <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: s.color, marginBottom: 10 }}>Startup play</div>
              <p style={{ fontSize: 14, color: "#374151", lineHeight: 1.7, fontStyle: "italic" }}>{s.startup}</p>
            </div>
            <div style={{ background: "#fefce8", borderRadius: 12, padding: 20, border: "1px solid #fef08a" }}>
              <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: "#92400e", marginBottom: 10 }}>Our picks</div>
              <p style={{ fontSize: 13, color: "#78350f", lineHeight: 1.65 }}>{s.picks}</p>
            </div>
          </div>
        </div>
      ) : (
        <p style={{ textAlign: "center", color: "var(--gl)", fontSize: 14, fontStyle: "italic", padding: 20 }}>David needed one well-aimed stone. Select to explore.</p>
      )}
    </div>
  );
}

const LAYERS = [
  { name: "Foundation Models", sub: "The Goliaths", color: "#1e1b4b", cos: [{ n: "OpenAI", v: "$300B", t: "g" }, { n: "Anthropic", v: "$183B", t: "g" }, { n: "Google DeepMind", v: "\u2014", t: "g" }, { n: "xAI", v: "$200B+", t: "g" }, { n: "Thinking Machines", v: "$10B", t: "s" }, { n: "Mistral", v: "$13.2B", t: "s" }] },
  { name: "Protocols & Standards", sub: "The Plumbing", color: "#312e81", cos: [{ n: "MCP", v: "10K+ servers", t: "p" }, { n: "A2A (Google)", v: "50+ partners", t: "p" }, { n: "ACP (IBM)", v: "REST-based", t: "p" }, { n: "UCP", v: "20+ retailers", t: "p" }, { n: "AAIF", v: "Linux Foundation", t: "p" }] },
  { name: "Infrastructure Primitives", sub: "\u2605 Our Thesis", color: "#3730a3", cos: [{ n: "Skyfire", v: "$9.5M seed", t: "k" }, { n: "Circuit & Chisel", v: "$19.2M seed", t: "k" }, { n: "Wayfound", v: "Enterprise", t: "k" }, { n: "HiddenLayer", v: "Security", t: "s" }, { n: "Peta", v: "MCP Gateway", t: "s" }, { n: "Mem0", v: "41K GH \u2605", t: "s" }] },
  { name: "Orchestration", sub: "Coordination", color: "#4338ca", cos: [{ n: "LangSmith", v: "LangChain", t: "s" }, { n: "Harness", v: "$5.5B", t: "s" }, { n: "Boomi", v: "AgentStudio", t: "i" }, { n: "PlayerZero", v: "Context graphs", t: "s" }] },
  { name: "Vertical Agents", sub: "Domain-Specific", color: "#4f46e5", cos: [{ n: "Harvey", v: "$3B legal", t: "s" }, { n: "Hippocratic AI", v: "$1.6B health", t: "s" }, { n: "EvenUp", v: "$2B+ legal", t: "s" }, { n: "Sierra", v: "CX", t: "s" }, { n: "Alaffia", v: "$55M claims", t: "s" }, { n: "Cursor", v: "$29.3B dev", t: "s" }] },
  { name: "Agentic Commerce", sub: "Revenue Layer", color: "#6366f1", cos: [{ n: "Google UCP", v: "$1T TAM", t: "g" }, { n: "MC Agent Pay", v: "Jan 2026", t: "g" }, { n: "Stripe Agentic", v: "AI Hub", t: "g" }, { n: "Auxia", v: "Marketing", t: "s" }] },
];
const TC = { g: "#dc2626", s: "#2563eb", k: "#0a8754", p: "#b8860b", i: "#6b7280" };
const TL = { g: "GOLIATH", s: "STARTUP", k: "OUR PICK", p: "PROTOCOL", i: "INCUMBENT" };

function IndustryMap() {
  const [exp, setExp] = useState(2);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      {LAYERS.map((l, i) => (
        <div key={i}>
          <div onClick={() => setExp(exp === i ? null : i)} style={{ background: l.color, padding: "12px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", borderRadius: i === 0 ? "14px 14px 0 0" : i === LAYERS.length - 1 && exp !== i ? "0 0 14px 14px" : 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ color: "rgba(255,255,255,.35)", fontFamily: "var(--mono)", fontSize: 11 }}>L{i + 1}</span>
              <span style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>{l.name}</span>
              <span style={{ color: "rgba(255,255,255,.5)", fontSize: 11 }}>{"\u00B7"} {l.sub}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: "rgba(255,255,255,.5)", fontSize: 11, fontFamily: "var(--mono)" }}>{l.cos.length}</span>
              <span style={{ color: "#fff", fontSize: 16, transform: exp === i ? "rotate(180deg)" : "none", transition: "transform .3s", display: "inline-block" }}>{"\u25BE"}</span>
            </div>
          </div>
          {exp === i && (
            <div style={{ background: "#f8fafc", padding: 16, display: "flex", flexWrap: "wrap", gap: 8, borderLeft: `3px solid ${l.color}`, animation: "fadeUp .3s ease" }}>
              {l.cos.map((c, j) => (
                <Tip key={j} text={`${TL[c.t]} \u00B7 ${c.v}`}>
                  <div style={{ background: "#fff", borderRadius: 10, padding: "8px 14px", border: `1.5px solid ${TC[c.t]}20`, display: "flex", flexDirection: "column", gap: 1, minWidth: 120, boxShadow: "0 1px 4px rgba(0,0,0,.03)", transition: "all .2s", cursor: "default" }} onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"} onMouseLeave={e => e.currentTarget.style.transform = "none"}>
                    <span style={{ fontSize: 8, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: TC[c.t] }}>{TL[c.t]}</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: "#0a0a0f" }}>{c.n}</span>
                    <span style={{ fontSize: 10, color: "#6b7280" }}>{c.v}</span>
                  </div>
                </Tip>
              ))}
            </div>
          )}
        </div>
      ))}
      <div style={{ display: "flex", gap: 14, marginTop: 10, justifyContent: "center", flexWrap: "wrap" }}>
        {Object.entries(TL).map(([k, v]) => (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 10, color: "var(--gray)" }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: TC[k] }} />{v}
          </div>
        ))}
      </div>
    </div>
  );
}

const VENN = {
  infra: { title: "Infrastructure Primitives", items: ["Skyfire (payments)", "Circuit & Chisel (ATXP)", "HiddenLayer (security)", "Peta (MCP gateway)", "Mem0 (memory)"], color: "#2563eb" },
  vertical: { title: "Vertical Agents", items: ["Harvey (legal)", "Hippocratic (health)", "EvenUp (legal)", "Alaffia (claims)", "Sierra (CX)"], color: "#0a8754" },
  protocols: { title: "Protocols & Standards", items: ["MCP (Anthropic\u2192LF)", "A2A (Google)", "UCP (commerce)", "AAIF (governance)"], color: "#b8860b" },
  iv: { title: "Infra \u00D7 Vertical", items: ["Wayfound (guardian agents)", "Corti (claims + AI)", "Paratus Health (ops)"], color: "#1a5276" },
  ip: { title: "Infra \u00D7 Protocols", items: ["MintMCP Gateway", "Portkey (governance)", "Bifrost (routing)"], color: "#7d6608" },
  vp: { title: "Vertical \u00D7 Protocols", items: ["Denki (audit)", "Caseflood.ai (legal ops)", "Aden (multi-agent ERP)"], color: "#1e8449" },
  center: { title: "\u2605 The Prize: Full Stack", items: ["Protocol-level infra for vertical agents", "Open standard + monetized control plane", "This is the fund-returning bet"], color: "#7c3aed" },
};

function VennSection() {
  const [h, setH] = useState(null);
  const d = h ? VENN[h] : null;
  return (
    <div style={{ display: "flex", gap: 32, alignItems: "flex-start", flexWrap: "wrap" }}>
      <svg viewBox="0 0 420 380" style={{ width: 400, minWidth: 280, flex: "0 0 auto" }}>
        <defs><filter id="gl"><feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
        {[["160", "150", "infra", "#2563eb"], ["260", "150", "vertical", "#0a8754"], ["210", "245", "protocols", "#b8860b"]].map(([cx, cy, id, col]) => (
          <circle key={id} cx={cx} cy={cy} r="115" fill={h === id ? `${col}20` : `${col}08`} stroke={col} strokeWidth={h === id ? 3 : 1.5} style={{ cursor: "pointer", transition: "all .3s", filter: h === id ? "url(#gl)" : "none" }} onMouseEnter={() => setH(id)} onMouseLeave={() => setH(null)} />
        ))}
        <text x="110" y="105" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563eb">Infrastructure</text>
        <text x="110" y="122" textAnchor="middle" fontSize="10" fill="#2563eb80">Primitives</text>
        <text x="310" y="105" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0a8754">Vertical</text>
        <text x="310" y="122" textAnchor="middle" fontSize="10" fill="#0a875480">Agents</text>
        <text x="210" y="335" textAnchor="middle" fontSize="14" fontWeight="700" fill="#b8860b">Protocols</text>
        <text x="210" y="352" textAnchor="middle" fontSize="10" fill="#b8860b80">& Standards</text>
        <rect x="195" y="125" width="30" height="35" fill="transparent" style={{ cursor: "pointer" }} onMouseEnter={() => setH("iv")} onMouseLeave={() => setH(null)} />
        <rect x="160" y="190" width="30" height="35" fill="transparent" style={{ cursor: "pointer" }} onMouseEnter={() => setH("ip")} onMouseLeave={() => setH(null)} />
        <rect x="230" y="190" width="30" height="35" fill="transparent" style={{ cursor: "pointer" }} onMouseEnter={() => setH("vp")} onMouseLeave={() => setH(null)} />
        <circle cx="210" cy="190" r="22" fill={h === "center" ? "#7c3aed25" : "#7c3aed08"} stroke="#7c3aed" strokeWidth="2.5" strokeDasharray="5 3" style={{ cursor: "pointer", animation: "glow 3s infinite" }} onMouseEnter={() => setH("center")} onMouseLeave={() => setH(null)} />
        <text x="210" y="195" textAnchor="middle" fontSize="14" fontWeight="700" fill="#7c3aed">{"\u2605"}</text>
      </svg>
      <div style={{ flex: 1, minWidth: 240 }}>
        {d ? (
          <div style={{ background: "#fff", borderRadius: 14, padding: 24, border: `2px solid ${d.color}20`, boxShadow: `0 8px 30px ${d.color}10`, animation: "fadeUp .3s ease" }}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: d.color, marginBottom: 6 }}>Intersection</div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 22, color: "var(--ink)", marginBottom: 14 }}>{d.title}</div>
            {d.items.map((it, i) => <div key={i} style={{ fontSize: 14, color: "#4b5563", lineHeight: 1.9, paddingLeft: 18, position: "relative" }}><span style={{ position: "absolute", left: 0, color: d.color, fontWeight: 700 }}>{"\u2192"}</span>{it}</div>)}
          </div>
        ) : (
          <div style={{ padding: 40, textAlign: "center" }}>
            <div style={{ fontSize: 32, marginBottom: 8, animation: "float 3s infinite" }}>{"\u{1F3AF}"}</div>
            <p style={{ color: "var(--gl)", fontSize: 14, fontStyle: "italic" }}>Hover over circles & intersections</p>
          </div>
        )}
      </div>
    </div>
  );
}

function BarChart({ data, maxVal }) {
  const [r, v] = useInView();
  return (
    <div ref={r} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {data.map((d, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 70, fontSize: 12, color: "var(--gray)", textAlign: "right", flexShrink: 0, fontFamily: "var(--mono)" }}>{d.label}</span>
          <div style={{ flex: 1, height: 32, background: "#f1f5f9", borderRadius: 8, overflow: "hidden" }}>
            <div style={{ height: "100%", width: v ? `${(d.value / maxVal) * 100}%` : "0%", background: `linear-gradient(90deg,${d.color},${d.color}cc)`, borderRadius: 8, transition: `width 1.2s cubic-bezier(.22,1,.36,1) ${i * 200}ms`, display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 10 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: "#fff", fontFamily: "var(--mono)" }}>{d.display}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

const PICKS_FRAME = "Agents need to communicate (Agentmail), pay (Skyfire), and be governed (Wayfound). These are the three missing primitives.";

const MU = [
  { s: "Agentmail", i: "SendGrid/Twilio", a: "Agent Communication", sa: ["Agent-to-human & agent-to-agent via email", "Universal wedge \u2014 every workflow touches email", "Infrastructure primitive, not application layer", "Growing integration count across agent frameworks"], ia: ["Massive existing email infrastructure", "Enterprise trust and compliance", "Could add agent features incrementally", "Established API developer ecosystem"], v: "Agentmail wins if agents need purpose-built communication primitives. Key risk: email may be displaced by agent-native protocols. Watch integration count and framework adoption as proof signals." },
  { s: "Skyfire", i: "Stripe", a: "Agent Payments", sa: ["Agent-native day one", "KYA (Know Your Agent) identity \u2014 regulatory inevitability", "USDC instant settlement", "First-mover in agent payment rails"], ia: ["Massive merchant network", "Developer trust", "Could build as feature", "Invested in C&C"], v: "Skyfire wins if agents need specialized rails with identity verification. KYA is the regulatory inevitability angle \u2014 as agent transaction volume grows, \u2018Know Your Agent\u2019 becomes mandatory, and Skyfire builds it first." },
  { s: "Wayfound", i: "LangSmith", a: "Agent Governance", sa: ["Business-user UI for CIOs, not devs", "Cross-client benchmarking = unique data moat", "Guardian agent paradigm", "Salesforce integration"], ia: ["Developer adoption", "Full observability", "LangChain ecosystem", "Open source"], v: "Wayfound wins the enterprise buyer persona \u2014 CIOs need dashboards, not debugging tools. Cross-client benchmarking creates a data moat that compounds with each deployment." },
];

function MatchupsSection() {
  const [a, setA] = useState(0);
  const m = MU[a];
  return (
    <div>
      <div style={{ background: "linear-gradient(135deg,#f0f9ff,#ede9fe,#fef3c7)", borderRadius: 14, padding: "18px 24px", marginBottom: 24, border: "1px solid #e0e7ff" }}>
        <p style={{ fontSize: 14, color: "#1e293b", lineHeight: 1.7, fontStyle: "italic", textAlign: "center" }}>{"\u2605"} {PICKS_FRAME}</p>
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
        {MU.map((mu, i) => (
          <button key={i} onClick={() => setA(i)} style={{ padding: "10px 20px", borderRadius: 100, border: a === i ? "2px solid var(--ink)" : "2px solid #e5e7eb", background: a === i ? "var(--ink)" : "#fff", color: a === i ? "#fff" : "#374151", fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all .25s" }}>{mu.s} vs {mu.i}</button>
        ))}
      </div>
      <div style={{ background: "#fff", borderRadius: 20, overflow: "hidden", border: "1px solid #e5e7eb", boxShadow: "0 4px 30px rgba(0,0,0,.04)" }}>
        <div style={{ background: "linear-gradient(135deg,#0a0a0f,#1e293b)", padding: "24px 32px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ color: "#60a5fa", fontWeight: 700, fontSize: 22, fontFamily: "var(--serif)" }}>{m.s}</span>
          <div style={{ textAlign: "center" }}>
            <div style={{ color: "#475569", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 3 }}>vs</div>
            <div style={{ color: "#64748b", fontSize: 10 }}>{m.a}</div>
          </div>
          <span style={{ color: "#f87171", fontWeight: 700, fontSize: 22, fontFamily: "var(--serif)" }}>{m.i}</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          <div style={{ padding: 24, borderRight: "1px solid #f1f5f9" }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#2563eb", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 14 }}>David</div>
            {m.sa.map((x, i) => <div key={i} style={{ fontSize: 14, color: "#374151", lineHeight: 1.8, paddingLeft: 18, position: "relative" }}><span style={{ position: "absolute", left: 0, color: "#2563eb", fontWeight: 700 }}>+</span>{x}</div>)}
          </div>
          <div style={{ padding: 24 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#dc2626", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 14 }}>Goliath</div>
            {m.ia.map((x, i) => <div key={i} style={{ fontSize: 14, color: "#374151", lineHeight: 1.8, paddingLeft: 18, position: "relative" }}><span style={{ position: "absolute", left: 0, color: "#dc2626", fontWeight: 700 }}>+</span>{x}</div>)}
          </div>
        </div>
        <div style={{ padding: "18px 32px", background: "#fffbeb", borderTop: "1px solid #fef3c7" }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: "#92400e", textTransform: "uppercase", letterSpacing: 1 }}>Verdict: </span>
          <span style={{ fontSize: 14, color: "#78350f", lineHeight: 1.7 }}>{m.v}</span>
        </div>
      </div>
    </div>
  );
}

const TL_DATA = [
  { date: "Aug 2024", event: "Skyfire launches \u2014 first payment network for AI agents", type: "funding" },
  { date: "Apr 2025", event: "Google A2A protocol with 50+ partners", type: "protocol" },
  { date: "Aug 2025", event: "Bessemer: vertical AI 10x larger than SaaS", type: "thesis" },
  { date: "Sep 2025", event: "Circuit & Chisel raises $19.2M, ATXP protocol", type: "funding" },
  { date: "Nov 2025", event: "Deloitte: agent market $8.5B by 2026", type: "data" },
  { date: "Dec 2025", event: "MCP donated to Linux Foundation as AAIF", type: "protocol" },
  { date: "Jan 2026", event: "Google UCP + MC Agent Pay + Stripe Agentic launch", type: "inflection" },
  { date: "Feb 2026", event: "This memo \u2014 infrastructure thesis crystallizes", type: "us" },
];
const TLC = { funding: "#2563eb", protocol: "#b8860b", thesis: "#7c3aed", data: "#0891b2", inflection: "#dc2626", us: "#0a8754" };

function TimelineSection() {
  const [h, setH] = useState(null);
  return (
    <div style={{ position: "relative", paddingLeft: 32 }}>
      <div style={{ position: "absolute", left: 8, top: 0, bottom: 0, width: 2, background: "linear-gradient(to bottom,#2563eb,#7c3aed,#dc2626,#0a8754)" }} />
      {TL_DATA.map((t, i) => (
        <FadeIn key={i} delay={i * 80}>
          <div style={{ position: "relative", paddingBottom: 28, paddingLeft: 28, cursor: "default" }} onMouseEnter={() => setH(i)} onMouseLeave={() => setH(null)}>
            <div style={{ position: "absolute", left: -8, top: 4, width: 18, height: 18, borderRadius: "50%", background: h === i || i >= 6 ? TLC[t.type] : "#fff", border: `2.5px solid ${TLC[t.type]}`, transition: "all .3s", boxShadow: h === i || i >= 6 ? `0 0 0 5px ${TLC[t.type]}20` : "none", transform: h === i ? "scale(1.3)" : "none" }} />
            <div style={{ fontSize: 12, fontWeight: 700, color: TLC[t.type], fontFamily: "var(--mono)" }}>{t.date}</div>
            <div style={{ fontSize: 14, color: h === i ? "var(--ink)" : "#4b5563", lineHeight: 1.6, marginTop: 2, transition: "all .2s", fontWeight: h === i ? 600 : 400 }}>{t.event}</div>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}

const OPEN_QUESTIONS = [
  { q: "At what transaction volume do agent-specific payment rails become necessary vs. existing Stripe/PayPal APIs?", ask: "Skyfire CEO, Stripe PM", why: "Determines if this is a new category or a feature" },
  { q: "How do enterprises actually measure ROI on agent deployments today? What\u2019s the decision-making unit?", ask: "CIO at Fortune 500 deploying agents", why: "Determines if the buying motion exists at scale" },
  { q: "Will agent-to-agent communication converge on one protocol (MCP/A2A) or fragment like messaging did?", ask: "Anthropic MCP team, Google A2A lead", why: "Protocol fragmentation = infrastructure opportunity, convergence = winner-take-all" },
  { q: "What happens to agent infrastructure companies when foundation model providers build these primitives natively?", ask: "Vertical agent founders (Harvey, Sierra)", why: "The Stripe-builds-it risk, need to understand switching costs" },
  { q: "How are seed-stage AI infra companies thinking about gross margin expansion from 50-70% toward SaaS-like 80%+?", ask: "The founders themselves", why: "Determines long-term business model viability" },
];

function OpenQuestionsSection() {
  const [expanded, setExpanded] = useState(null);
  const colors = ["#2563eb", "#7c3aed", "#b8860b", "#dc2626", "#0a8754"];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {OPEN_QUESTIONS.map((oq, i) => (
        <FadeIn key={i} delay={i * 80}>
          <div
            onClick={() => setExpanded(expanded === i ? null : i)}
            style={{ background: "#fff", borderRadius: 14, padding: "20px 24px", border: expanded === i ? `2px solid ${colors[i]}` : "1px solid #e5e7eb", cursor: "pointer", transition: "all .3s", boxShadow: expanded === i ? `0 8px 30px ${colors[i]}10` : "0 1px 4px rgba(0,0,0,.02)" }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: `${colors[i]}10`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--mono)", fontSize: 14, fontWeight: 700, color: colors[i], flexShrink: 0 }}>{i + 1}</div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 15, fontWeight: 600, color: "var(--ink)", lineHeight: 1.6 }}>{oq.q}</p>
                {expanded === i && (
                  <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, animation: "fadeUp .3s ease" }} className="rg">
                    <div style={{ background: "#f8fafc", borderRadius: 10, padding: 14 }}>
                      <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: colors[i], marginBottom: 6 }}>Who to ask</div>
                      <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.6 }}>{oq.ask}</p>
                    </div>
                    <div style={{ background: `${colors[i]}06`, borderRadius: 10, padding: 14, border: `1px solid ${colors[i]}12` }}>
                      <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: colors[i], marginBottom: 6 }}>Why it matters</div>
                      <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.6 }}>{oq.why}</p>
                    </div>
                  </div>
                )}
              </div>
              <span style={{ color: "var(--gl)", fontSize: 16, transform: expanded === i ? "rotate(180deg)" : "none", transition: "transform .3s", flexShrink: 0, marginTop: 4 }}>{"\u25BE"}</span>
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}

export default function App() {
  const S = { padding: "72px 48px", maxWidth: 1100, margin: "0 auto" };
  const ey = (t) => <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2.5, color: "var(--al)", marginBottom: 8 }}>{t}</div>;
  const hd = (t) => <h2 style={{ fontFamily: "var(--serif)", fontSize: 36, color: "var(--ink)", letterSpacing: -.8, marginBottom: 8, lineHeight: 1.15 }}>{t}</h2>;
  const sb = (t) => <p style={{ fontSize: 16, color: "var(--gray)", maxWidth: 580, marginBottom: 36, lineHeight: 1.75 }}>{t}</p>;
  const divider = <div style={{ height: 1, background: "linear-gradient(90deg,transparent,#e2e8f0,transparent)", margin: "0 48px" }} />;

  return (
    <div>
      <style>{CSS}</style>
      <Nav />
      <Hero />

      {divider}
      <section id="fluency" style={S}>
        <FadeIn>{ey("Part 01 \u2014 AI Fluency")}</FadeIn>
        <FadeIn delay={100}>{hd("My AI Stack")}</FadeIn>
        <FadeIn delay={150}>{sb("Seven tools chained into an integrated DD pipeline. Click any tool to explore.")}</FadeIn>
        <FadeIn delay={250}><ToolsSection /></FadeIn>
        <FadeIn delay={350} style={{ marginTop: 32 }}><Pipeline /></FadeIn>
      </section>

      {divider}
      <section id="shift" style={S}>
        <FadeIn>{ey("Technical Understanding")}</FadeIn>
        <FadeIn delay={100}>{hd("The Technical Shift")}</FadeIn>
        <FadeIn delay={150}>{sb("Three structural forces reshaping where value accrues in the AI stack.")}</FadeIn>
        <TechnicalShift />
      </section>

      {divider}
      <section id="stones" style={S}>
        <FadeIn>{ey("Framework \u2014 Wake of Goliath")}</FadeIn>
        <FadeIn delay={100}>{hd("David\u2019s Five Stones")}</FadeIn>
        <FadeIn delay={150}>{sb("From my book on AI startup defensibility. Weapons that work because you\u2019re small.")}</FadeIn>
        <FadeIn delay={250}><StonesSection /></FadeIn>
      </section>

      {divider}
      <section id="map" style={S}>
        <FadeIn>{ey("Part 02 \u2014 Investment Memo")}</FadeIn>
        <FadeIn delay={100}>{hd("The AI Agent Value Stack")}</FadeIn>
        <FadeIn delay={150}>{sb("Six layers. Click each to explore the players.")}</FadeIn>
        <FadeIn delay={250}><IndustryMap /></FadeIn>
      </section>

      {divider}
      <section id="venn" style={S}>
        <FadeIn>{ey("Market Map")}</FadeIn>
        <FadeIn delay={100}>{hd("Where the Layers Intersect")}</FadeIn>
        <FadeIn delay={150}>{sb("Highest-conviction bets live at the intersection. Hover to explore.")}</FadeIn>
        <FadeIn delay={250}><VennSection /></FadeIn>

        <FadeIn delay={100} style={{ marginTop: 48 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }} className="rg">
            <div>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: 22, marginBottom: 18 }}>Market Trajectory</h3>
              <BarChart maxVal={53} data={[
                { label: "2025", value: 7.8, display: "$7.8B", color: "#2563eb" },
                { label: "2026", value: 12, display: "$12B", color: "#3b82f6" },
                { label: "2028", value: 28, display: "$28B", color: "#6366f1" },
                { label: "2030", value: 52.6, display: "$52.6B", color: "#4f46e5" },
              ]} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[["41%", "CAGR", "#2563eb"], ["42%", "Seed premium", "#0a8754"], ["400%", "Vert AI YoY", "#7c3aed"], ["80%", "Adoption '26", "#b8860b"], ["$1.7T", "Commerce TAM", "#dc2626"], ["10K+", "MCP servers", "#0891b2"]].map(([v, l, c]) => (
                <div key={l} style={{ background: "#fff", borderRadius: 12, padding: 14, border: "1px solid #f1f5f9", textAlign: "center", transition: "all .2s", cursor: "default" }} onMouseEnter={e => e.currentTarget.style.transform = "scale(1.04)"} onMouseLeave={e => e.currentTarget.style.transform = "none"}>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 22, fontWeight: 700, color: c }}>{v}</div>
                  <div style={{ fontSize: 10, color: "var(--gray)", marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </section>

      {divider}
      <section id="thesis" style={S}>
        <FadeIn>
          <div style={{ background: "linear-gradient(135deg,#1a3a5c,#0f2940,#1e1b4b)", borderRadius: 24, padding: 44, color: "#fff", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: "-20%", right: "-10%", width: 350, height: 350, borderRadius: "50%", background: "radial-gradient(circle,rgba(99,102,241,.15),transparent 70%)" }} />
            <div style={{ position: "relative" }}>
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2.5, color: "#60a5fa", marginBottom: 8 }}>Seed Investment Thesis</div>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: 30, marginBottom: 16, lineHeight: 1.2, maxWidth: 700 }}>Infrastructure primitives = TCP/IP moment for the agent economy</h3>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(255,255,255,.85)", maxWidth: 700, marginBottom: 28 }}>Agents moving from "read path" to "write path." Infrastructure for autonomous action doesn't exist yet. MC/Visa/Stripe/Google all launched agentic commerce Jan 2026.</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }} className="rg">
                {[
                  ["Why Now", "MC/Visa/Stripe/Google convergence Jan 2026. Protocol standardization (AAIF). 10-50x inference cost drop."],
                  ["Seed Winner", "Protocol-level positioning. Domain founders (ex-Stripe, ex-Ripple). Multi-platform neutrality. Wedge\u2192platform."],
                  ["Fund-Returning If", "Agent tx $1B+/yr by 2028. Default primitive in every framework. $1T retail \u2192 1-3% at infra = $10-30B rev."]
                ].map(([t, d]) => (
                  <div key={t} style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 14, padding: 20, transition: "all .3s", cursor: "default" }} onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,.1)"} onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,.06)"}>
                    <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: "#60a5fa", marginBottom: 8 }}>{t}</div>
                    <p style={{ fontSize: 13, lineHeight: 1.7, color: "rgba(255,255,255,.8)" }}>{d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={200} style={{ marginTop: 36 }}>
          <div style={{ background: "#fff", borderRadius: 20, padding: 32, border: "1px solid #e5e7eb" }}>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, color: "var(--al)", marginBottom: 6 }}>Evaluation Framework</div>
            <h3 style={{ fontFamily: "var(--serif)", fontSize: 24, color: "var(--ink)", marginBottom: 20 }}>Seed Winner Criteria</h3>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: "2px solid #e5e7eb" }}>
                    <th style={{ textAlign: "left", padding: "10px 12px", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: "var(--gray)" }}>Criteria</th>
                    {["Agentmail", "Skyfire", "Wayfound"].map(n => <th key={n} style={{ textAlign: "center", padding: "10px 12px", fontSize: 12, fontWeight: 700, color: "var(--accent)" }}>{n}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Developer demand signal", "GitHub stars, framework integrations, organic adoption", [2, 2, 1]],
                    ["Genuine infra blindspot", "Not just a feature an incumbent could ship", [3, 3, 2]],
                    ["Wedge into existing workflows", "Doesn\u2019t require behavior change", [3, 2, 2]],
                    ["Multi-platform neutrality", "Works across OpenAI, Anthropic, Google, open-source", [3, 3, 3]],
                    ["Founder-market fit", "Domain expertise, not just AI enthusiasm", [2, 3, 3]],
                  ].map(([criterion, desc, scores], idx) => (
                    <tr key={idx} style={{ borderBottom: "1px solid #f1f5f9" }}>
                      <td style={{ padding: "12px 12px" }}>
                        <div style={{ fontWeight: 600, color: "var(--ink)", marginBottom: 2 }}>{criterion}</div>
                        <div style={{ fontSize: 11, color: "var(--gl)" }}>{desc}</div>
                      </td>
                      {scores.map((score, si) => (
                        <td key={si} style={{ textAlign: "center", padding: "12px 8px" }}>
                          <div style={{ display: "flex", justifyContent: "center", gap: 3 }}>
                            {[1, 2, 3].map(dot => (
                              <div key={dot} style={{ width: 10, height: 10, borderRadius: "50%", background: dot <= score ? ["#2563eb", "#0a8754", "#7c3aed"][si] : "#e5e7eb", transition: "all .3s" }} />
                            ))}
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr style={{ borderTop: "2px solid #e5e7eb" }}>
                    <td style={{ padding: "12px 12px", fontWeight: 700, color: "var(--ink)" }}>Total</td>
                    {[13, 13, 11].map((total, ti) => (
                      <td key={ti} style={{ textAlign: "center", padding: "12px 8px" }}>
                        <span style={{ fontFamily: "var(--mono)", fontSize: 18, fontWeight: 700, color: ["#2563eb", "#0a8754", "#7c3aed"][ti] }}>{total}<span style={{ fontSize: 11, color: "var(--gl)" }}>/15</span></span>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </FadeIn>
      </section>

      {divider}
      <section id="matchups" style={S}>
        <FadeIn>{ey("David vs Goliath")}</FadeIn>
        <FadeIn delay={100}>{hd("Product Matchups")}</FadeIn>
        <FadeIn delay={150}>{sb("How our picks compare against incumbents.")}</FadeIn>
        <FadeIn delay={250}><MatchupsSection /></FadeIn>
      </section>

      {divider}
      <section id="timeline" style={S}>
        <FadeIn>{ey("Convergence")}</FadeIn>
        <FadeIn delay={100}>{hd("Why Now \u2014 The Timeline")}</FadeIn>
        <FadeIn delay={150}>{sb("January 2026 was the inflection point.")}</FadeIn>
        <FadeIn delay={250}><TimelineSection /></FadeIn>
      </section>

      {divider}
      <section id="video" style={S}>
        <FadeIn>{ey("Part 03 \u2014 Video Script")}</FadeIn>
        <FadeIn delay={100}>{hd("60-Second Script")}</FadeIn>
        <FadeIn delay={150}>{sb("Reference for natural delivery.")}</FadeIn>
        <FadeIn delay={250}>
          <div style={{ maxWidth: 650 }}>
            {[
              ["0-10s", "The Hook", "Everyone\u2019s talking about vertical AI agents. But the agents aren\u2019t the best Seed bet. The infrastructure they need to act \u2014 that\u2019s the opportunity.", "#2563eb"],
              ["10-30s", "Core Insight", "Agents can recommend but can\u2019t pay, verify identity, or take governed actions. Then Jan 2026 \u2014 MC, Visa, Stripe, Google all launched agentic commerce.", "#6366f1"],
              ["30-50s", "What Excites Me", "Skyfire = agent wallets. Circuit & Chisel = agent micropayments (Stripe-backed). Wayfound = guardian agents. Infrastructure with protocol positioning.", "#7c3aed"],
              ["50-60s", "Open Risk", "Does Stripe build this? History: MongoDB, Datadog, Snowflake thrived next to cloud giants. Window is 18-24 months.", "#dc2626"],
            ].map(([time, label, text, color], i) => (
              <div key={i} style={{ position: "relative", paddingLeft: 80, paddingBottom: 28, borderLeft: i < 3 ? "2px solid #e5e7eb" : "none", marginLeft: 44 }}>
                <div style={{ position: "absolute", left: -52, top: 0, fontFamily: "var(--mono)", fontSize: 12, color, fontWeight: 600 }}>{time}</div>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, color, marginBottom: 6 }}>{label}</div>
                <div style={{ fontSize: 15, color: "#374151", lineHeight: 1.8 }}>{text}</div>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {divider}
      <section id="questions" style={S}>
        <FadeIn>{ey("Due Diligence")}</FadeIn>
        <FadeIn delay={100}>{hd("What We Don\u2019t Know Yet")}</FadeIn>
        <FadeIn delay={150}>{sb("Five open questions that would sharpen conviction. Click each to see who to ask and why it matters.")}</FadeIn>
        <OpenQuestionsSection />
      </section>

      {divider}
      <section id="appendix" style={S}>
        <FadeIn>{ey("Appendix \u2014 AI Workflow")}</FadeIn>
        <FadeIn delay={100}>{hd("Research Methodology")}</FadeIn>
        <FadeIn delay={200}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 20 }} className="rg">
            <div style={{ background: "#f0fdf4", borderRadius: 14, padding: 24, border: "1px solid #bbf7d0" }}>
              <h4 style={{ fontSize: 14, fontWeight: 700, color: "#065f46", marginBottom: 12 }}>{"\u2713"} Where AI Excelled</h4>
              {["n8n + Firecrawl mapped 50+ sources in hours", "Extended Thinking synthesized landscape in single pass", "Claude Code validated MCP with working prototype", "LlamaIndex RAG surfaced patterns across 200+ memos", "Manus mapped 3 regulatory jurisdictions autonomously"].map(t => (
                <div key={t} style={{ fontSize: 13, color: "#374151", lineHeight: 1.7, paddingLeft: 16, position: "relative", marginBottom: 4 }}><span style={{ position: "absolute", left: 0, color: "#059669" }}>{"\u2192"}</span>{t}</div>
              ))}
            </div>
            <div style={{ background: "#fef2f2", borderRadius: 14, padding: 24, border: "1px solid #fecaca" }}>
              <h4 style={{ fontSize: 14, fontWeight: 700, color: "#991b1b", marginBottom: 12 }}>{"\u2717"} Required Human Judgment</h4>
              {["Startup picks needed pattern recognition", "\u2018Infra vs apps\u2019 conviction was judgment call", "Jan 2026 as inflection vs hype needed synthesis", "Risk calibration needed domain intuition"].map(t => (
                <div key={t} style={{ fontSize: 13, color: "#374151", lineHeight: 1.7, paddingLeft: 16, position: "relative", marginBottom: 4 }}><span style={{ position: "absolute", left: 0, color: "#dc2626" }}>{"\u2192"}</span>{t}</div>
              ))}
            </div>
          </div>
        </FadeIn>
        <FadeIn delay={250} style={{ marginTop: 24 }}>
          <div style={{ background: "linear-gradient(135deg,#0f172a,#1e293b)", borderRadius: 16, padding: 28, color: "#fff" }}>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, color: "#60a5fa", marginBottom: 10 }}>Built, Not Just Analyzed</div>
            {[
              "This website was vibecoded and deployed as the assessment deliverable itself",
              "PIVT (pivt.dev) \u2014 AI-powered M&A disbursement platform, built with Claude Code",
              "The best way to evaluate AI infrastructure is to be a power user of it",
            ].map((item, i) => (
              <div key={i} style={{ fontSize: 14, color: "rgba(255,255,255,.85)", lineHeight: 1.8, paddingLeft: 20, position: "relative", marginBottom: 6 }}>
                <span style={{ position: "absolute", left: 0, color: "#60a5fa", fontWeight: 700 }}>{"\u2192"}</span>{item}
              </div>
            ))}
          </div>
        </FadeIn>
        <FadeIn delay={300}>
          <div style={{ marginTop: 24, fontSize: 13, color: "var(--gray)", lineHeight: 1.8 }}>
            <strong style={{ color: "var(--ink)" }}>Sources:</strong> Foundation Capital (Dec 2025) {"\u00B7"} CB Insights {"\u00B7"} Deloitte {"\u00B7"} Bessemer {"\u00B7"} Linux Foundation AAIF {"\u00B7"} Google UCP {"\u00B7"} Citi Ventures {"\u00B7"} TechCrunch / Crunchbase {"\u00B7"} Pipeline: Firecrawl {"\u2192"} n8n {"\u2192"} LlamaIndex {"\u2192"} Claude 4.6 {"\u2192"} Claude Code {"\u2192"} Vercel
          </div>
        </FadeIn>
      </section>

      <footer style={{ padding: 48, borderTop: "1px solid #e5e7eb", display: "flex", justifyContent: "space-between", maxWidth: 1100, margin: "0 auto", flexWrap: "wrap", gap: 12 }}>
        <span style={{ fontSize: 13, color: "var(--gl)" }}>William {"\u2014"} 500 Global Assessment {"\u2014"} February 2026</span>
        <span style={{ fontSize: 13, color: "var(--gl)", fontStyle: "italic" }}>Built with conviction. Tested with adversarial rigor.</span>
      </footer>
    </div>
  );
}