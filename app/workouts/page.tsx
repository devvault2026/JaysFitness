import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const products = [
    { title: "8 Week Muscle Builder", price: "$49", desc: "Scientific hypertrophy volume progression.", link: "#" },
    { title: "12 Week Shred Protocol", price: "$69", desc: "For extreme cuts and contest prep conditioning.", link: "#" },
    { title: "Home Gym Dominance", price: "$29", desc: "Minimal equipment, maximum output.", link: "#" }
];

export const metadata = {
    title: "Workout Plans | Jay's Fitness",
    description: "One-off programs for targeted goals.",
};

export default function Workouts() {
    return (
        <main>
            <Navbar />
            <section className="section" style={{ minHeight: "60vh", display: "flex", alignItems: "center", position: "relative" }}>
                <div className="container">
                    <div className="mono" style={{ color: "var(--accent)", letterSpacing: "0.2em", marginBottom: "1rem" }}>
                        DIGITAL GOODS
                    </div>
                    <h1 style={{ fontSize: "5rem", maxWidth: "800px", lineHeight: "1" }}>
                        Programs. <br /> On Demand.
                    </h1>
                    <p style={{ fontSize: "1.25rem", maxWidth: "600px", marginTop: "2rem", lineHeight: "1.6" }}>
                        Ready to execute but don&apos;t need 1-on-1 coaching? Grab a plan and get to work.
                    </p>

                    <div className="grid grid-cols-3" style={{ marginTop: "5rem", gap: "2rem" }}>
                        {products.map((prod) => (
                            <div key={prod.title} style={{ border: "1px solid var(--border)", padding: "3rem", display: "flex", flexDirection: "column" }}>
                                <div style={{ marginBottom: "1rem", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                                    <h3 style={{ fontSize: "1.5rem" }}>{prod.title}</h3>
                                    <div className="mono" style={{ color: "var(--accent)", fontSize: "1.2rem" }}>{prod.price}</div>
                                </div>
                                <p style={{ marginBottom: "2rem", flexGrow: 1 }}>{prod.desc}</p>
                                <a href={prod.link} className="btn btn-primary" style={{ textAlign: "center", justifyContent: "center" }}>
                                    Buy Now
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
