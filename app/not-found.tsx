export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#0a0f2e",
        color: "#faf7f0",
        textAlign: "center",
        padding: "20px",
        fontFamily: "Inter, system-ui, sans-serif",
      }}>
      <div style={{ fontSize: "48px", marginBottom: "12px" }}>🙏</div>
      <h1 style={{ fontFamily: "Georgia, serif", fontSize: "28px", color: "#c9a84c", marginBottom: "8px" }}>
        Page Not Found
      </h1>
      <p style={{ color: "#9b93a8", marginBottom: "24px" }}>
        Let&apos;s get you back to the prayer guide.
      </p>
      <a
        href="/"
        style={{
          background: "linear-gradient(135deg,#c9a84c,#e8c96d)",
          color: "#0a0f2e",
          fontWeight: 700,
          padding: "12px 28px",
          borderRadius: "40px",
          textDecoration: "none",
          fontSize: "13px",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
        }}>
        Return Home
      </a>
    </div>
  );
}
