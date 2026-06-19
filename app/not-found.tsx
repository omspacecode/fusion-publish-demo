export default function NotFound() {
  return (
    <main style={{ display: "flex", minHeight: "100vh", alignItems: "center", justifyContent: "center", fontFamily: "sans-serif" }}>
      <div style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: "4rem", color: "#e5e7eb", fontWeight: 700 }}>404</h1>
        <p style={{ color: "#374151" }}>Page not found</p>
        <a href="/" style={{ marginTop: "1rem", display: "inline-block", color: "#2563eb" }}>
          Go home
        </a>
      </div>
    </main>
  );
}
