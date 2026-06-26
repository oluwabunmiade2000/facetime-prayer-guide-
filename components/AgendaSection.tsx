import { AGENDA } from "@/data/eventContent";

export default function AgendaSection() {
  return (
    <div className="px-5 py-8 bg-navy-mid">
      <div className="section-eyebrow">Tonight&apos;s Flow</div>
      <h2 className="font-playfair font-bold text-white mb-5" style={{ fontSize: "26px" }}>
        Agenda
      </h2>

      <div className="flex flex-col">
        {AGENDA.map((item, i) => (
          <div key={i} className="flex gap-4" style={{ paddingBottom: i < AGENDA.length - 1 ? "20px" : "0" }}>
            {/* Left: time + connector line */}
            <div className="flex flex-col items-end flex-shrink-0 w-14">
              <div className="text-gold font-bold text-right leading-tight" style={{ fontSize: "10px" }}>
                {item.time.replace(" PM", "")}<br />
                <span style={{ fontSize: "8px", fontWeight: 400, color: "var(--text-muted)" }}>PM</span>
              </div>
              {i < AGENDA.length - 1 && (
                <div className="w-px flex-1 mt-1" style={{ minHeight: "20px",
                  background: "linear-gradient(to bottom,var(--gold),rgba(201,168,76,0.15))" }} />
              )}
            </div>

            {/* Dot */}
            <div className="flex flex-col items-center flex-shrink-0 pt-1">
              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ background: "var(--gold)", border: "2px solid var(--navy-mid)" }} />
            </div>

            {/* Content */}
            <div className="flex-1 pb-1">
              <div className="text-white font-semibold leading-snug" style={{ fontSize: "14px" }}>
                {item.emoji} {item.title}
              </div>
              <div className="text-muted-custom mt-0.5" style={{ fontSize: "12px" }}>
                {item.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
