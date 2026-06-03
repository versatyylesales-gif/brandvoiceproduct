import IntakeClient from "../../../components/IntakeClient.jsx";
import { getConfig } from "../../../lib/config.js";

export default async function IntakePage({ params }) {
  const { slug } = await params;
  const config = await getConfig(slug);

  if (!config) {
    return (
      <main style={{
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "'EB Garamond', serif", color: "#ece4d2", textAlign: "center", padding: 40,
        background: "radial-gradient(120% 80% at 50% 18%, #1c1710 0%, #0a0908 55%, #050403 100%)",
      }}>
        <div>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", color: "#e3c477", fontSize: 32 }}>
            No intake found for “{slug}”
          </h1>
          <p style={{ color: "#8c8270", marginTop: 12 }}>
            Register this client in the database, or use a profession template slug.
          </p>
        </div>
      </main>
    );
  }

  return <IntakeClient config={config} slug={slug} />;
}
