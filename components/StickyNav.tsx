"use client";

const NAV_ITEMS = [
  { href: "#agenda",       icon: "📋", label: "Agenda"   },
  { href: "#stations",     icon: "⚡", label: "Stations" },
  { href: "#declarations", icon: "📣", label: "Declare"  },
  { href: "#partner",      icon: "🤝", label: "Partner"  },
];

export default function StickyNav() {
  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full flex z-50"
      style={{
        maxWidth: "480px",
        background: "rgba(10,15,46,0.96)",
        borderTop: "1px solid rgba(201,168,76,0.3)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        paddingBottom: "env(safe-area-inset-bottom, 8px)",
      }}>
      {NAV_ITEMS.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="flex-1 flex flex-col items-center gap-1 py-2 px-1 no-underline active:opacity-70 transition-opacity"
          style={{ textDecoration: "none" }}>
          <span style={{ fontSize: "18px" }}>{item.icon}</span>
          <span className="text-muted-custom font-semibold uppercase tracking-wide"
            style={{ fontSize: "9px" }}>
            {item.label}
          </span>
        </a>
      ))}
    </nav>
  );
}
