"use client";

import { motion } from "framer-motion";
import { Check, ShieldCheck, Zap, Target } from "lucide-react";

const programs = [
    {
        title: "1-on-1 Premium Coaching",
        description: "The ultimate transformation experience with direct daily access and complete lifestyle management.",
        features: ["Daily Check-ins", "Custom Meal Plans", "Form Analysis Video Reviews", "Supplement Protocol", "Unlimited Messaging"],
        icon: <ShieldCheck size={32} />,
        cta: "Apply for 1-on-1",
        ideal: "Serious commitment"
    },
    {
        title: "Elite Online Coaching",
        description: "High-level programming and nutrition guidance with weekly accountability for consistent progress.",
        features: ["Weekly Check-ins", "Custom Training Blocks", "Macro Goals & Adjustment", "Monthly Strategy Call", "Execution App Access"],
        icon: <Zap size={32} />,
        cta: "Join Online Coaching",
        ideal: "Self-motivated athletes"
    },
    {
        title: "Custom Performance Programs",
        description: "Specific 12-week blueprint designed purely for your biological profile and specific goals.",
        features: ["12-Week Training Split", "Targeted Weak Point Training", "Nutrition Framework", "Program Tracking Tool"],
        icon: <Target size={32} />,
        cta: "Get Your Program",
        ideal: "Goal-oriented individual"
    }
];

export default function Programs() {
    return (
        <section className="section" id="programs">
            <div className="container">
                <div style={{ textAlign: "center", marginBottom: "5rem" }}>
                    <h2>Systematized Progress</h2>
                    <p>Choose the level of immersion that matches your ambition.</p>
                </div>

                <div className="grid grid-cols-3" style={{ gap: "2rem" }}>
                    {programs.map((program, idx) => (
                        <motion.div
                            key={program.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.15 }}
                            whileHover={{ y: -10 }}
                            className="glass-lab"
                            style={{
                                padding: "2rem",
                                borderRadius: "var(--border-radius)",
                                display: "flex",
                                flexDirection: "column",
                                position: "relative",
                                background: "rgba(10, 10, 10, 0.7)",
                                border: "1px solid rgba(255,255,255,0.05)"
                            }}
                        >
                            {idx === 0 && (
                                <div style={{ position: "absolute", top: "1rem", right: "1rem" }}>
                                    <span style={{
                                        background: "rgba(230, 57, 70, 0.1)",
                                        color: "var(--accent)",
                                        padding: "0.2rem 0.6rem",
                                        borderRadius: "20px",
                                        fontSize: "0.6rem",
                                        fontWeight: "bold",
                                        border: "1px solid var(--accent)"
                                    }}>
                                        Only 3 Spots Left
                                    </span>
                                </div>
                            )}
                            <div style={{ color: "var(--accent)", marginBottom: "1.25rem" }}>
                                {program.icon}
                            </div>
                            <h3 style={{ marginBottom: "1rem", fontSize: "1.25rem" }}>{program.title}</h3>
                            <p style={{ fontSize: "0.85rem", marginBottom: "1.5rem", minHeight: "3rem", color: "var(--text-secondary)" }}>{program.description}</p>

                            <div style={{ marginBottom: "2rem", flexGrow: 1 }}>
                                <div style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--accent)", fontWeight: "bold", marginBottom: "1rem" }}>Included:</div>
                                <ul style={{ listStyle: "none", padding: 0 }}>
                                    {program.features.map(f => (
                                        <li key={f} style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.6rem", fontSize: "0.85rem", color: "var(--text-dim)" }}>
                                            <Check size={14} color="var(--accent)" /> {f}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "1.25rem", marginTop: "auto" }}>
                                <div style={{ fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.1em", opacity: 0.5, marginBottom: "1rem" }}>
                                    Perfect for: {program.ideal}
                                </div>
                                <button className={idx === 0 ? 'btn btn-primary' : 'btn btn-outline'} style={{ width: "100%", padding: "0.75rem", fontSize: "0.85rem" }}>
                                    {program.cta}
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
