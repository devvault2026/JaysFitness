"use client";

import { motion } from "framer-motion";
import { ArrowUp, UserPlus, FileText, Activity } from "lucide-react";

export default function OutcomeData() {
    const cases = [
        {
            name: "Subject // MARK.S",
            metrics: [
                { label: "BF Reduction", val: "-14%", icon: <ArrowUp style={{ transform: "rotate(180deg)" }} /> },
                { label: "LBM Increase", val: "+7.2LB", icon: <ArrowUp /> },
                { label: "Strength Index", val: "+32%", icon: <ArrowUp /> }
            ],
            img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070"
        },
        {
            name: "Subject // SARAH.L",
            metrics: [
                { label: "Metabolic Rate", val: "+210KCAL", icon: <ArrowUp /> },
                { label: "Waste Reduction", val: "-4.5IN", icon: <ArrowUp style={{ transform: "rotate(180deg)" }} /> },
                { label: "Performance Grade", val: "A+", icon: <ArrowUp /> }
            ],
            img: "https://images.unsplash.com/photo-1583454110551-21f2fa2ec617?q=80&w=2070"
        },
    ];

    return (
        <section className="section">
            <div className="container">
                <div className="flex-responsive" style={{ justifyContent: "space-between", alignItems: "flex-end", marginBottom: "4rem" }}>
                    <div>
                        <div className="mono" style={{ color: "var(--accent)", fontSize: "0.80rem", marginBottom: "1rem", letterSpacing: "0.4em" }}>THE PROOF</div>
                        <h2>Engineered <br /> Outcomes</h2>
                    </div>
                    <div style={{ maxWidth: "450px" }}>
                        <p className="mono" style={{ opacity: 0.6, fontSize: "0.9rem" }}>
                            Data-verified transformations from our active system participants. We don&apos;t just track pixels; we track biological progress.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2" style={{ gap: "2rem" }}>
                    {cases.map((cs, idx) => (
                        <motion.div
                            key={cs.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="glass-lab"
                            style={{ overflow: "hidden", borderRadius: "8px" }}
                        >
                            <div style={{ height: "300px", position: "relative" }}>
                                <img src={cs.img} alt={cs.name} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(100%) contrast(1.1)" }} />
                                <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: "50%", background: "linear-gradient(to bottom, transparent, rgba(5,5,5,1))" }} />
                                <div style={{ position: "absolute", bottom: "1.5rem", left: "1.5rem" }}>
                                    <div className="mono" style={{ fontSize: "1.1rem", color: "white" }}>{cs.name}</div>
                                </div>
                            </div>
                            <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                                <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
                                    {cs.metrics.map(m => (
                                        <div key={m.label}>
                                            <div className="data-label" style={{ fontSize: "0.6rem" }}>{m.label}</div>
                                            <div className="mono" style={{ fontSize: "1.25rem", fontWeight: "bold", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                                {m.val} <span style={{ color: "var(--accent)" }}>{m.icon}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Industry Benchmarks */}
                <div className="grid grid-cols-4" style={{ marginTop: "4rem", gap: "1px", background: "var(--border)" }}>
                    {[
                        { label: "Protocol Compliance", val: "94%" },
                        { label: "Client Retention", val: "98%" },
                        { label: "Systems Integrated", val: "1.2k+" },
                        { label: "Success Rate", val: "100%" }
                    ].map(stat => (
                        <div key={stat.label} style={{ background: "var(--background)", padding: "2rem 1rem", textAlign: "center" }}>
                            <div className="data-label" style={{ marginBottom: "0.5rem" }}>{stat.label}</div>
                            <div className="mono" style={{ fontSize: "1.5rem", color: "white" }}>{stat.val}</div>
                        </div>
                    ))}
                </div>

                <div style={{ marginTop: "6rem", textAlign: "center" }}>
                    <div className="mono" style={{ fontSize: "1rem", marginBottom: "3rem", color: "white" }}>System Entrance Requirements:</div>
                    <div className="grid grid-cols-3" style={{ maxWidth: "900px", margin: "0 auto", gap: "1.5rem" }}>
                        <div className="glass-lab" style={{ padding: "2rem 1rem" }}>
                            <UserPlus size={24} style={{ marginBottom: "1.5rem", color: "var(--accent)" }} />
                            <div className="mono" style={{ fontSize: "0.75rem" }}>01. Tracking</div>
                        </div>
                        <div className="glass-lab" style={{ padding: "2rem 1rem" }}>
                            <FileText size={24} style={{ marginBottom: "1.5rem", color: "var(--accent)" }} />
                            <div className="mono" style={{ fontSize: "0.75rem" }}>02. Biometrics</div>
                        </div>
                        <div className="glass-lab" style={{ padding: "2rem 1rem" }}>
                            <Activity size={24} style={{ marginBottom: "1.5rem", color: "var(--accent)" }} />
                            <div className="mono" style={{ fontSize: "0.75rem" }}>03. Mindset</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
