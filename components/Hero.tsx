"use client";
import { EVENT_INFO, KEY_SCRIPTURES } from "@/data/eventContent";

export default function Hero() {
  return (
    <div id="top" className="relative overflow-hidden min-h-[560px]"
      style={{ background: "linear-gradient(170deg,#0a0f2e 0%,#1a1040 40%,#0d1535 100%)" }}>

      {/* Decorative glows */}
      <div className="absolute -top-16 -right-20 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle,rgba(201,168,76,0.12) 0%,transparent 70%)" }} />
      <div className="absolute bottom-10 -left-16 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle,rgba(61,43,110,0.4) 0%,transparent 70%)" }} />

      {/* Church brand bar */}
      <div className="relative z-10 flex items-center gap-3 px-5 pt-5">
        <div className="w-11 h-11 rounded-full flex items-center justify-center text-center flex-shrink-0 border-2"
          style={{
            background: "linear-gradient(135deg,#1c3a8a,#2d5cc8)",
            borderColor: "var(--gold)",
            fontSize: "8px", fontWeight: 700, color: "var(--gold)", lineHeight: 1.1,
          }}>
          RCCG<br />POR
        </div>
        <div>
          <div className="text-sm font-bold text-white tracking-wide">{EVENT_INFO.churchName}</div>
          <div className="text-gold" style={{ fontSize: "9px", letterSpacing: "0.12em", fontWeight: 600 }}>
            YOUNG ADULTS · PRAYER &amp; FELLOWSHIP
          </div>
        </div>
      </div>

      {/* Main hero content */}
      <div className="relative z-10 px-5 pt-5">
        <div className="section-eyebrow flex items-center gap-2">
          <span className="flex-1 h-px max-w-[40px]"
            style={{ background: "linear-gradient(to right,transparent,var(--gold))" }} />
          Prayer Night
          <span className="flex-1 h-px max-w-[40px]"
            style={{ background: "linear-gradient(to left,transparent,var(--gold))" }} />
        </div>

        {/* Giant title */}
        <h1 className="font-playfair font-black leading-none mb-1"
          style={{ fontSize: "clamp(64px,20vw,88px)", letterSpacing: "-0.01em" }}>
          <span className="text-white block">FACE</span>
          <span className="block" style={{ color: "var(--gold)" }}>TIME</span>
        </h1>

        {/* Tagline */}
        <div className="flex items-center gap-2 my-4"
          style={{ fontSize: "9px", letterSpacing: "0.15em", fontWeight: 600, textTransform: "uppercase" }}>
          <span className="text-light-muted">PAUSE</span>
          <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: "var(--gold)", opacity: 0.6 }} />
          <span style={{ color: "var(--gold)" }}>PRAY</span>
          <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: "var(--gold)", opacity: 0.6 }} />
          <span className="text-light-muted">CONNECT</span>
        </div>

        {/* Scripture block */}
        <div className="rounded-2xl p-4 mb-5"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.25)" }}>
          <div className="text-gold mb-2"
            style={{ fontSize: "8px", letterSpacing: "0.18em", fontWeight: 700, textTransform: "uppercase" }}>
            Key Scriptures
          </div>
          {KEY_SCRIPTURES.map((s, i) => (
            <div key={i}
              className={`font-playfair italic text-cream leading-relaxed`}
              style={{
                fontSize: "13px",
                paddingBottom: i < KEY_SCRIPTURES.length - 1 ? "10px" : "0",
                marginBottom: i < KEY_SCRIPTURES.length - 1 ? "6px" : "0",
                borderBottom: i < KEY_SCRIPTURES.length - 1 ? "1px solid rgba(201,168,76,0.15)" : "none",
              }}>
              "{s.text}"
              <span className="block mt-1 not-italic font-sans font-bold text-gold"
                style={{ fontSize: "10px" }}>
                — {s.reference}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Event info strip */}
      <div className="grid grid-cols-3"
        style={{ background: "rgba(201,168,76,0.1)", borderTop: "1px solid rgba(201,168,76,0.2)" }}>
        {[
          { icon: "📅", label: "Date", value: "Fri June 26" },
          { icon: "🕕", label: "Time", value: EVENT_INFO.time },
          { icon: "📍", label: "Location", value: "Main Auditorium" },
        ].map((item) => (
          <div key={item.label} className="text-center py-4 px-2">
            <div className="text-lg mb-1">{item.icon}</div>
            <div className="text-muted-custom" style={{ fontSize: "8px", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600 }}>
              {item.label}
            </div>
            <div className="text-white font-bold leading-tight mt-0.5" style={{ fontSize: "12px" }}>
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
