import Link from "next/link";
import { listProfessions } from "../lib/config.js";

export default function Home() {
  const professions = listProfessions();
  return (
    <main style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", gap: 24,
      fontFamily: "'EB Garamond', serif", color: "#ece4d2",
      background: "radial-gradient(120% 80% at 50% 18%, #1c1710 0%, #0a0908 55%, #050403 100%)",
      padding: 40, textAlign: "center",
    }}>
      <div style={{ fontStyle: "italic", color: "#c9a24b" }}>Brand Voice Intake</div>
      <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 40, letterSpacing: "0.06em", textTransform: "uppercase", color: "#e3c477" }}>
        A conversation, not a form
      </h1>
      <p style={{ color: "#8c8270", maxWidth: 520 }}>
        Each link opens an intake themed for that profession or client. Send a client their own slug
        (e.g. <code>/intake/cam-law</code>); these templates work immediately.
      </p>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
        {professions.map((p) => (
          <Link key={p} href={`/intake/${p}`} style={{
            color: "#c9a24b", border: "1px solid rgba(201,162,75,0.4)", borderRadius: 40,
            padding: "12px 26px", textDecoration: "none", textTransform: "capitalize", letterSpacing: "0.04em",
          }}>
            {p} demo →
          </Link>
        ))}
      </div>
    </main>
  );
}
