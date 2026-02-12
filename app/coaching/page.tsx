import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const services = [
    {
        title: "1-on-1 Performance",
        price: "$500 / month",
        desc: "Complete daily access. Form video review, weekly calls, and bespoke nutrient timing.",
        link: "https://cal.com/jayfitness/strategy",
        feature: "ELITE ACCESS"
    },
    {
        title: "Online Protocol",
        price: "$250 / month",
        desc: "Weekly check-ins, custom programming, and bi-weekly diet adjustments via the app.",
        link: "https://cal.com/jayfitness/discovery",
        feature: "MOST POPULAR"
    },
    {
        title: "Hybrid Model",
        price: "$350 / month",
        desc: "Combination of autonomous tracking with monthly deep-dive strategy calls.",
        link: "https://cal.com/jayfitness/hybrid",
        feature: "AUTONOMOUS + GUIDANCE"
    }
];

export const metadata = {
    title: "Coaching Options | Jay's Fitness",
    description: "Select your level of integration with the JayProtocol™.",
};

export default function Coaching() {
    return (
        <main>
            <Navbar />
            <section className="section" style={{ minHeight: "80vh", display: "flex", alignItems: "center", position: "relative" }}>
                <div className="container">
                    <div className="mono" style={{ color: "var(--accent)", letterSpacing: "0.2em", marginBottom: "1rem" }}>
                        INTEGRATION TIERS
                    </div>
                    <h1 style={{ fontSize: "5rem", maxWidth: "800px", lineHeight: "1" }}>
                        Choose Your <br /> Protocol.
                    </h1>
                    <p style={{ fontSize: "1.25rem", maxWidth: "600px", marginTop: "2rem" }}>
                        Invest in a system that guarantees ROI. We provide the infrastructure; you provide the effort.
                    </p>

                    <div className="grid grid-cols-3" style={{ marginTop: "5rem", gap: "2rem" }}>
                        {services.map((svc) => (
                            <div key={svc.title} style={{ border: "1px solid var(--border)", padding: "3rem", position: "relative", display: "flex", flexDirection: "column" }}>
                                <div className="mono" style={{ fontSize: "0.7rem", color: "var(--accent)", position: "absolute", top: "1.5rem", right: "1.5rem" }}>
                                    {svc.feature}
                                </div>
                                <h3 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>{svc.title}</h3>
                                <div className="mono" style={{ fontSize: "1.25rem", marginBottom: "1.5rem", opacity: 0.6 }}>{svc.price}</div>
                                <p style={{ marginBottom: "3rem", lineHeight: "1.6" }}>{svc.desc}</p>
                                <a href={svc.link} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ marginTop: "auto", width: "100%", justifyContent: "center" }}>
                                    Apply Now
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
