import { CONGREGATIONAL_PRAYERS } from "@/data/eventContent";

export default function CongregationalPrayers() {
  return (
    <div className="px-5 py-8 bg-navy">
      <div className="section-eyebrow">First Prayer Session</div>
      <h2 className="font-playfair font-bold text-white mb-2" style={{ fontSize: "26px" }}>
        Congregational Prayers
      </h2>
      <p className="text-muted-custom mb-6" style={{ fontSize: "13px", lineHeight: 1.6 }}>
        Preparing our hearts to seek God&apos;s face — pray these together.
      </p>

      <div>
        {CONGREGATIONAL_PRAYERS.map((item, i) => (
          <div key={i}
            className="py-3"
            style={{ borderBottom: i < CONGREGATIONAL_PRAYERS.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
            <div className="flex gap-3">
              {/* Number badge */}
              <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5"
                style={{ background: "var(--gold)", fontSize: "9px", fontWeight: 800, color: "var(--navy)" }}>
                {i + 1}
              </div>
              <div className="flex-1">
                <p className="text-light-muted leading-relaxed" style={{ fontSize: "13px" }}>
                  {item.prayer}
                </p>
                <p className="text-gold italic mt-1" style={{ fontSize: "10.5px" }}>
                  {item.verses.join(" · ")}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
