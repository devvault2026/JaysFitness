"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const transformations = [
    { id: 1, name: "Mark S.", result: "Lost 22lbs, Added 5lbs Muscle", image_before: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070", image_after: "https://images.unsplash.com/photo-1583454110551-21f2fa2ec617?q=80&w=2070" },
    { id: 2, name: "Sarah L.", result: "Physique Recomposition", image_before: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2070", image_after: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070" },
    { id: 3, name: "James K.", result: "Competition Prep - 12 Weeks", image_before: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070", image_after: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070" },
];

export default function SocialProof() {
    return (
        <section className="section" style={{ background: "var(--surface-1)" }}>
            <div className="container">
                <div style={{ textAlign: "center", marginBottom: "4rem" }}>
                    <h2 style={{ fontSize: "3rem", marginBottom: "1rem" }}>Transformation Proof</h2>
                    <p style={{ maxWidth: "600px", margin: "0 auto" }}>Undeniable results from clients who committed to the process. No shortcuts, just science.</p>
                </div>

                <div className="grid grid-cols-3">
                    {transformations.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            style={{ background: "var(--surface-2)", borderRadius: "var(--border-radius)", overflow: "hidden", border: "1px solid rgba(255,255,255,0.05)" }}
                        >
                            <div style={{ height: "300px", position: "relative", display: "flex" }}>
                                <div style={{ flex: 1, background: `url(${item.image_before})`, backgroundSize: "cover", backgroundPosition: "center", filter: "grayscale(100%) brightness(0.7)" }} />
                                <div style={{ flex: 1, background: `url(${item.image_after})`, backgroundSize: "cover", backgroundPosition: "center", borderLeft: "2px solid var(--accent)" }} />
                                <div style={{ position: "absolute", top: "1rem", left: "1rem", background: "rgba(0,0,0,0.8)", padding: "0.25rem 0.5rem", fontSize: "0.7rem", fontWeight: "bold", textTransform: "uppercase" }}>Before</div>
                                <div style={{ position: "absolute", top: "1rem", right: "1rem", background: "var(--accent)", padding: "0.25rem 0.5rem", fontSize: "0.7rem", fontWeight: "bold", textTransform: "uppercase" }}>After</div>
                            </div>
                            <div style={{ padding: "1.5rem" }}>
                                <h3 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>{item.name}</h3>
                                <p style={{ color: "var(--foreground)", fontWeight: "bold", fontSize: "0.875rem" }}>{item.result}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div style={{ marginTop: "6rem", display: "flex", justifyContent: "center", gap: "4rem", borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "4rem", flexWrap: "wrap" }}>
                    <div style={{ textAlign: "center" }}>
                        <div style={{ fontSize: "3rem", fontWeight: "bold", fontFamily: "var(--font-display)", color: "var(--accent)" }}>500+</div>
                        <div style={{ fontSize: "0.875rem", textTransform: "uppercase", letterSpacing: "0.1em", opacity: 0.6 }}>Lives Transformed</div>
                    </div>
                    <div style={{ textAlign: "center" }}>
                        <div style={{ fontSize: "3rem", fontWeight: "bold", fontFamily: "var(--font-display)", color: "var(--accent)" }}>10+</div>
                        <div style={{ fontSize: "0.875rem", textTransform: "uppercase", letterSpacing: "0.1em", opacity: 0.6 }}>Years Experience</div>
                    </div>
                    <div style={{ textAlign: "center" }}>
                        <div style={{ fontSize: "3rem", fontWeight: "bold", fontFamily: "var(--font-display)", color: "var(--accent)" }}>98%</div>
                        <div style={{ fontSize: "0.875rem", textTransform: "uppercase", letterSpacing: "0.1em", opacity: 0.6 }}>Client Retention</div>
                    </div>
                </div>

                <div style={{ display: "flex", justifyContent: "center", gap: "2rem", marginTop: "4rem", opacity: 0.5 }}>
                    <img src="https://upload.wikimedia.org/wikipedia/commons/e/e9/Nas_icon.svg" alt="NASM" style={{ height: "30px", filter: "invert(1) grayscale(1)" }} />
                    <img src="https://upload.wikimedia.org/wikipedia/en/thumb/3/3b/Precision_Nutrition_logo.svg/1200px-Precision_Nutrition_logo.svg.png" alt="PN" style={{ height: "30px", filter: "invert(1) grayscale(1)" }} />
                </div>
            </div>
        </section>
    );
}
