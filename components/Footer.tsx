import { EVENT_INFO } from "@/data/eventContent";

export default function Footer() {
  return (
    <footer
      className="text-center px-5 pt-8 pb-10"
      style={{
        background: "linear-gradient(170deg,#06091a,#0d1030)",
        borderTop: "1px solid rgba(201,168,76,0.2)",
      }}>
      {/* Logo */}
      <div className="font-playfair font-bold text-white mb-1" style={{ fontSize: "20px" }}>
        {EVENT_INFO.churchName}
      </div>
      <div className="text-gold font-bold mb-4"
        style={{ fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase" }}>
        Young Adults · Prayer &amp; Fellowship
      </div>

      {/* Gold divider */}
      <div className="w-16 h-px mx-auto mb-4"
        style={{ background: "linear-gradient(to right,transparent,var(--gold),transparent)" }} />

      {/* Tagline */}
      <p className="font-playfair italic text-light-muted mb-4 leading-relaxed" style={{ fontSize: "15px" }}>
        &ldquo;{EVENT_INFO.footerTagline}&rdquo;
      </p>

      <div className="w-16 h-px mx-auto mb-4"
        style={{ background: "linear-gradient(to right,transparent,var(--gold),transparent)" }} />

      <p className="text-muted-custom" style={{ fontSize: "11px" }}>
        {EVENT_INFO.closingLine}
      </p>

      {/* Back to top */}
      <a
        href="#top"
        className="block mt-5 text-gold font-bold uppercase tracking-widest"
        style={{ fontSize: "11px" }}>
        ↑ Back to Top
      </a>
    </footer>
  );
}
