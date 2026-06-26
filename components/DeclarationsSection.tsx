"use client";
import { useState } from "react";
import { DECLARATIONS } from "@/data/eventContent";

export default function DeclarationsSection() {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="px-5 py-8 bg-navy">
      <div className="section-eyebrow">Corporate Reading</div>
      <h2 className="font-playfair font-bold text-white mb-2" style={{ fontSize: "26px" }}>
        Scripture Declarations
      </h2>
      <p className="text-muted-custom mb-4" style={{ fontSize: "13px", lineHeight: 1.6 }}>
        Read each declaration aloud together. Speak it over your life in faith.
      </p>

      {!revealed && (
        <div className="text-center py-6">
          <button
            onClick={() => setRevealed(true)}
            className="inline-block font-bold tracking-widest uppercase rounded-full cursor-pointer border-none"
            style={{
              background: "linear-gradient(135deg,var(--gold),var(--gold-light))",
              color: "var(--navy)",
              fontSize: "13px",
              letterSpacing: "0.06em",
              padding: "13px 28px",
            }}>
            ✦ Begin Declarations
          </button>
        </div>
      )}

      {revealed && (
        <div>
          {DECLARATIONS.map((decl, i) => (
            <div
              key={i}
              className="rounded-xl p-4 mb-2.5"
              style={{
                background: decl.isLast
                  ? "linear-gradient(135deg,rgba(201,168,76,0.08),rgba(61,43,110,0.12))"
                  : "var(--navy-card)",
                border: `1px solid ${decl.isLast ? "rgba(201,168,76,0.5)" : "rgba(201,168,76,0.15)"}`,
              }}>
              {/* Number + reference */}
              <div className="text-gold font-bold mb-1.5"
                style={{ fontSize: "9px", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                {i + 1} · {decl.reference} — {decl.title}
              </div>
              {/* Verse */}
              <p className="font-playfair italic text-muted-custom leading-relaxed mb-2 pb-2"
                style={{ fontSize: "12.5px", borderBottom: "1px solid rgba(201,168,76,0.12)" }}>
                &ldquo;{decl.verse}&rdquo;
              </p>
              {/* Declaration */}
              <p className="text-white font-medium leading-relaxed" style={{ fontSize: "13.5px" }}>
                {decl.declaration}
                {decl.isLast && (
                  <span className="font-bold text-gold ml-1">🙏</span>
                )}
              </p>
            </div>
          ))}

          {/* Collapse button */}
          <div className="text-center pt-4">
            <button
              onClick={() => { setRevealed(false); window.scrollTo({ top: document.getElementById("declarations")?.offsetTop ?? 0, behavior: "smooth" }); }}
              className="text-gold font-bold uppercase tracking-widest cursor-pointer border-none bg-transparent"
              style={{ fontSize: "11px" }}>
              ↑ Close Declarations
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
