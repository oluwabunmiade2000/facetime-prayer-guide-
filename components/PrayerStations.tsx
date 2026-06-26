"use client";
import { useState } from "react";
import { PRAYER_STATIONS } from "@/data/eventContent";

export default function PrayerStations() {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggle = (i: number) => setOpenId(openId === i ? null : i);

  return (
    <div className="px-5 py-8 bg-navy-mid">
      <div className="section-eyebrow">Prayer Stations</div>
      <h2 className="font-playfair font-bold text-white mb-5" style={{ fontSize: "26px" }}>
        Station Prayers
      </h2>

      {PRAYER_STATIONS.map((station, i) => {
        const isOpen = openId === i;
        return (
          <div key={i}
            className="rounded-2xl mb-3 overflow-hidden transition-all duration-200"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: `1px solid ${isOpen ? "rgba(201,168,76,0.5)" : "rgba(201,168,76,0.2)"}`,
            }}>

            {/* Header */}
            <button
              onClick={() => toggle(i)}
              className="w-full flex items-center gap-3 px-4 py-4 text-left"
              aria-expanded={isOpen}>
              {/* Icon */}
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${station.colorClass}`}>
                {station.emoji}
              </div>
              {/* Meta */}
              <div className="flex-1">
                <div className="text-gold font-bold" style={{ fontSize: "9px", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                  Station {station.number}
                </div>
                <div className="text-white font-bold mt-0.5" style={{ fontSize: "15px" }}>
                  {station.title}
                </div>
                <div className="text-muted-custom italic mt-0.5" style={{ fontSize: "11px" }}>
                  {station.themeRef}
                </div>
              </div>
              {/* Chevron */}
              <div className="text-gold flex-shrink-0 transition-transform duration-300"
                style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", fontSize: "18px" }}>
                ▾
              </div>
            </button>

            {/* Body */}
            {isOpen && (
              <div className="px-4 pb-5">
                {/* Theme verse */}
                <div className="rounded-r-lg p-3 mb-4 font-playfair italic"
                  style={{
                    background: "rgba(201,168,76,0.08)",
                    borderLeft: "3px solid var(--gold)",
                    fontSize: "12.5px",
                    color: "var(--cream)",
                    lineHeight: 1.6,
                  }}>
                  &ldquo;{station.themeVerse}&rdquo;
                  <span className="block mt-1 not-italic font-sans font-bold text-gold" style={{ fontSize: "10px" }}>
                    {station.themeRef}
                  </span>
                </div>

                {/* Prayer points */}
                {station.points.map((point, j) => (
                  <div key={j}
                    className="py-2.5"
                    style={{ borderBottom: j < station.points.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
                    <div className="flex gap-2.5">
                      <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5"
                        style={{ background: "var(--gold)", fontSize: "9px", fontWeight: 800, color: "var(--navy)" }}>
                        {j + 1}
                      </div>
                      <div className="flex-1">
                        <p className="text-light-muted leading-relaxed" style={{ fontSize: "13px" }}>
                          {point.prayer}
                        </p>
                        <p className="text-gold italic mt-1" style={{ fontSize: "10.5px" }}>
                          {point.verses.join(" · ")}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
