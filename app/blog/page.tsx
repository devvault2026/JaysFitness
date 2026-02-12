import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const articles = [
    { title: "Why Motivation is Weak", date: "Oct 12, 2024", desc: "Discipline is the only currency that matters.", tags: ["Mindset"] },
    { title: "The Truth About Cardio", date: "Sep 28, 2024", desc: "You don't need to run 5 miles a day to get lean.", tags: ["Fat Loss", "Science"] },
    { title: "Bulk Without Getting Fat", date: "Sep 15, 2024", desc: "Strategic surplus targets for lean mass accretion.", tags: ["Nutrition", "Muscle"] },
    { title: "Sleep: The Forgotten Anabolic", date: "Aug 30, 2024", desc: "If you aren't sleeping, you aren't growing.", tags: ["Recovery"] }
];

export const metadata = {
    title: "Fitness Intelligence | Jay's Fitness Blog",
    description: "Performance science and mindset articles.",
};

export default function Blog() {
    return (
        <main>
            <Navbar />
            <section className="section" style={{ paddingBottom: "3rem" }}>
                <div className="container">
                    <div className="mono" style={{ color: "var(--accent)", letterSpacing: "0.2em", marginBottom: "1rem" }}>
                        INTELLIGENCE
                    </div>
                    <h1 style={{ fontSize: "5rem", maxWidth: "800px", lineHeight: "1" }}>
                        The Lab <br /> Notes.
                    </h1>
                    <p style={{ marginTop: "2rem", maxWidth: "450px" }}>
                        Deep dives into the science of human performance. No bro-science. Just data.
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="grid grid-cols-2" style={{ gap: "4rem" }}>
                        {articles.map((art) => (
                            <div key={art.title} style={{ borderBottom: "1px solid var(--border)", paddingBottom: "3rem", marginBottom: "2rem" }}>
                                <div className="mono" style={{ fontSize: "0.8rem", color: "var(--text-dim)", marginBottom: "0.5rem" }}>{art.date} // {art.tags.join(", ")}</div>
                                <h2 style={{ fontSize: "2.5rem", marginBottom: "1rem", lineHeight: "1.1" }}>{art.title}</h2>
                                <p style={{ fontSize: "1.1rem", maxWidth: "500px", marginBottom: "2rem" }}>{art.desc}</p>
                                <a href="#" className="mono" style={{ color: "var(--accent)", borderBottom: "1px solid var(--accent)", paddingBottom: "2px" }}>READ BRIEFING</a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
