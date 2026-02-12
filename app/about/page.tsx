import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Authority from "@/components/Authority";

export const metadata = {
    title: "About Jaden Acquaah | Jay's Fitness",
    description: "The story behind the discipline. Built, not given.",
};

export default function About() {
    return (
        <main>
            <Navbar />
            <section className="section" style={{ minHeight: "60vh", display: "flex", alignItems: "center", position: "relative" }}>
                <div className="container">
                    <div className="mono" style={{ color: "var(--accent)", letterSpacing: "0.2em", marginBottom: "1rem" }}>
                        ORIGIN STORY
                    </div>
                    <h1 style={{ fontSize: "5rem", maxWidth: "800px", lineHeight: "1" }}>
                        Built. <br /> Not Given.
                    </h1>
                    <p style={{ fontSize: "1.25rem", maxWidth: "600px", marginTop: "2rem", lineHeight: "1.6" }}>
                        I didn&apos;t start as an athlete. I started as someone tired of average results.
                        Jay&apos;s Fitness isn&apos;t just a coaching business; it&apos;s the codification of my obsession with human potential.
                    </p>
                </div>
            </section>

            <Authority />

            <section className="section">
                <div className="container">
                    <h2 style={{ fontSize: "3rem", marginBottom: "3rem" }}>The Timeline</h2>
                    <div style={{ paddingLeft: "2rem", borderLeft: "1px solid var(--border)" }}>
                        {[
                            { year: "2018", title: "The Foundation", desc: "Certified NASM-CPT. Obsessed with biomechanics." },
                            { year: "2020", title: "The Shift", desc: "Moved entirely online. Started developing the JayProtocol™." },
                            { year: "2022", title: "Optimization", desc: "Integrated biometric tracking into all client programming." },
                            { year: "2024", title: "Expansion", desc: "Launched the Performance Intelligence System™." }
                        ].map((item) => (
                            <div key={item.year} style={{ marginBottom: "3rem", position: "relative" }}>
                                <div style={{ position: "absolute", left: "-2.4rem", top: "0.2rem", width: "12px", height: "12px", background: "var(--accent)", borderRadius: "50%" }} />
                                <div className="mono" style={{ color: "var(--accent)", marginBottom: "0.5rem" }}>{item.year}</div>
                                <h3 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>{item.title}</h3>
                                <p>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
