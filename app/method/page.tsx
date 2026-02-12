import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PerformanceStack from "@/components/PerformanceStack";

const pillars = [
    { step: "01", title: "Metabolic Targeting", desc: "No more guessing. We audit your biological metabolic rate first." },
    { step: "02", title: "Strength Architecture", desc: "Structural programming designed around your biomechanics." },
    { step: "03", title: "Recovery Metrics", desc: "Sleep, HRV, and CNS tracking ensure you adapt, not break." },
    { step: "04", title: "Nutrition Precision", desc: "Micros and nutrient timing become second nature." },
    { step: "05", title: "Recomposition", desc: "Long-term adherence strategies that reshape identity." }
];

export const metadata = {
    title: "JayProtocol™ Method | Performance Intelligence",
    description: "The 5-layer biometric-driven body transformation system.",
};

export default function Method() {
    return (
        <main>
            <Navbar />
            <section className="section" style={{ paddingBottom: "2rem" }}>
                <div className="container">
                    <h1 style={{ fontSize: "5rem", maxWidth: "900px", lineHeight: "1" }}>
                        Not Magic. <br /> Just <span style={{ color: "var(--accent)" }}>Physics.</span>
                    </h1>
                    <p style={{ maxWidth: "600px", marginTop: "2rem", fontSize: "1.25rem" }}>
                        We removed the guesswork. JayProtocol™ is a closed-loop system designed to force adaptation.
                    </p>
                </div>
            </section>

            <PerformanceStack />

            <section className="section">
                <div className="container">
                    <h2 style={{ fontSize: "3rem", marginBottom: "4rem" }}>The 5 Pillars</h2>
                    <div className="grid grid-cols-2" style={{ gap: "4rem" }}>
                        {pillars.map((pillar) => (
                            <div key={pillar.step} style={{ border: "1px solid var(--border)", padding: "3rem", position: "relative" }}>
                                <div className="mono" style={{ position: "absolute", top: "2rem", right: "2rem", color: "var(--accent)", fontSize: "2rem", opacity: 0.2 }}>{pillar.step}</div>
                                <h3 style={{ fontSize: "2rem", marginBottom: "1rem" }}>{pillar.title}</h3>
                                <p>{pillar.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
