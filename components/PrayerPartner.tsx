import { PRAYER_PARTNER } from "@/data/eventContent";

export default function PrayerPartner() {
  return (
    <div className="px-5 py-8"
      style={{ background: "linear-gradient(135deg,var(--purple) 0%,#2a1f50 100%)" }}>
      <div className="section-eyebrow">Tonight&apos;s Challenge</div>
      <h2 className="font-playfair font-bold text-white mb-5" style={{ fontSize: "26px" }}>
        {PRAYER_PARTNER.title}
      </h2>

      <div className="rounded-2xl p-6 text-center"
        style={{
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(201,168,76,0.25)",
        }}>
        <div className="text-5xl mb-3">🤝</div>
        <p className="text-light-muted leading-relaxed mb-6" style={{ fontSize: "13.5px" }}>
          {PRAYER_PARTNER.description}
        </p>

        {/* Steps */}
        <div className="text-left flex flex-col gap-3">
          {PRAYER_PARTNER.steps.map((step, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5"
                style={{ background: "var(--gold)", fontSize: "11px", fontWeight: 800, color: "var(--navy)" }}>
                {i + 1}
              </div>
              <p className="text-light-muted leading-relaxed" style={{ fontSize: "13px" }}>
                {step}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
