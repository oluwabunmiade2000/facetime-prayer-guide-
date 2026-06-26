import Hero from "@/components/Hero";
import AgendaSection from "@/components/AgendaSection";
import CongregationalPrayers from "@/components/CongregationalPrayers";
import PrayerStations from "@/components/PrayerStations";
import DeclarationsSection from "@/components/DeclarationsSection";
import PrayerPartner from "@/components/PrayerPartner";
import Footer from "@/components/Footer";
import StickyNav from "@/components/StickyNav";

export default function Home() {
  return (
    <main className="max-w-[480px] mx-auto relative">
      {/* ── Sections (IDs match sticky nav anchors) ── */}
      <Hero />

      <section id="agenda">
        <AgendaSection />
      </section>

      <section id="cong-prayers">
        <CongregationalPrayers />
      </section>

      <section id="stations">
        <PrayerStations />
      </section>

      <section id="declarations">
        <DeclarationsSection />
      </section>

      <section id="partner">
        <PrayerPartner />
      </section>

      <Footer />

      {/* Spacer so sticky nav doesn't overlap last content */}
      <div className="h-20" />

      {/* Fixed bottom navigation */}
      <StickyNav />
    </main>
  );
}
