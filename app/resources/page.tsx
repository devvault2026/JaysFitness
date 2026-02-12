import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const resources = [
    { title: "7 Day Shred Blueprint", type: "PDF Guide", desc: "My exact cutting protocol for rapid depletion.", image: "/shred.jpg", download: "#" },
    { title: "Macro Starter Guide", type: "Calculator", desc: "No more MyFitnessPal confusion. Just numbers.", image: "/macro.jpg", download: "#" },
    { title: "Grocery List Template", type: "Spreadsheet", desc: "Efficiency in the kitchen starts with the list.", image: "/grocery.jpg", download: "#" },
    { title: "Beginner Gym Split", type: "3-Day Plan", desc: "Stop wondering what to do. Start building.", image: "/split.jpg", download: "#" }
];

export const metadata = {
    title: "Free Resources | Jay's Fitness",
    description: "Download the blueprints to start your transformation today.",
};

export default function Resources() {
    return (
        <main>
            <Navbar />
            <section className="section" style={{ minHeight: "60vh", display: "flex", alignItems: "center", position: "relative" }}>
                <div className="container">
                    <div className="mono" style={{ color: "var(--accent)", letterSpacing: "0.2em", marginBottom: "1rem" }}>
                        THE BLUEPRINTS
                    </div>
                    <h1 style={{ fontSize: "5rem", maxWidth: "800px", lineHeight: "1" }}>
                        Start. <br /> Right Now.
                    </h1>
                    <p style={{ fontSize: "1.25rem", maxWidth: "600px", marginTop: "2rem", lineHeight: "1.6" }}>
                        Don&apos;t wait for Monday. Here are the tools to start optimizing immediately.
                    </p>

                    <div className="grid grid-cols-2" style={{ marginTop: "5rem", gap: "3rem" }}>
                        {resources.map((res) => (
                            <div key={res.title} style={{ border: "1px solid var(--border)", display: "flex", flexDirection: "column", position: "relative" }}>
                                <div style={{ padding: "3rem" }}>
                                    <div className="mono" style={{ color: "var(--accent)", marginBottom: "0.5rem" }}>{res.type}</div>
                                    <h3 style={{ fontSize: "2rem", marginBottom: "1rem" }}>{res.title}</h3>
                                    <p>{res.desc}</p>
                                    <a href={res.download} className="btn btn-outline" style={{ marginTop: "2rem", width: "fit-content" }}>
                                        Download Free
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
