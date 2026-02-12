import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OutcomeData from "@/components/OutcomeData";

export const metadata = {
    title: "Transformations | Jay & Performance",
    description: "Verified results. Fat loss, muscle gain, and elite recomposition.",
};

export default function Transformations() {
    return (
        <main>
            <Navbar />
            <section className="section" style={{ paddingBottom: "3rem" }}>
                <div className="container">
                    <div className="mono" style={{ color: "var(--accent)", letterSpacing: "0.2em", marginBottom: "1rem" }}>
                        THE EVIDENCE
                    </div>
                    <h1 style={{ fontSize: "5rem", maxWidth: "800px", lineHeight: "0.9" }}>
                        Data. Over. <br /> Everything.
                    </h1>
                    <p style={{ marginTop: "2rem", maxWidth: "450px" }}>
                        We measure everything. Your body fat, your strength, your energy, your confidence.
                        Here is the proof of system adherence.
                    </p>
                </div>
            </section>

            <OutcomeData />

            <section className="section">
                <div className="container">
                    <h2 style={{ fontSize: "3rem", marginBottom: "3rem" }}>Client Feedback</h2>
                    <div className="grid grid-cols-2" style={{ gap: "3rem" }}>
                        <div style={{ background: "rgba(255,255,255,0.05)", padding: "2rem" }}>
                            <p style={{ fontStyle: "italic", marginBottom: "2rem" }}>&quot;Jay doesn&apos;t just give you a workout plan. He architects your entire life around performance. I saved 10 years of trial and error.&quot;</p>
                            <div className="mono" style={{ color: "var(--accent)" }}>— Michael T. (Executive)</div>
                        </div>
                        <div style={{ background: "rgba(255,255,255,0.05)", padding: "2rem" }}>
                            <p style={{ fontStyle: "italic", marginBottom: "2rem" }}>&quot;The data-driven approach changed everything. Seeing my strength curve go up while my waist size went down was undeniable proof.&quot;</p>
                            <div className="mono" style={{ color: "var(--accent)" }}>— Sarah K. (Runner)</div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
