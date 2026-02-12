"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Lock, FileCheck, Users, X, Play } from "lucide-react";
import { useState } from "react";

export default function SystemAccess() {
    const [selectedTier, setSelectedTier] = useState<number | null>(null);

    const tiers = [
        {
            id: 0,
            title: "1-on-1 Coaching",
            price: "Application Only",
            desc: "Full-service architecture. We manage every variable of your life.",
            features: ["Daily Biometric Review", "Custom Nutrition Engineering", "24/7 Access to Jaden", "Video Form Analysis"],
            icon: <Lock size={24} />,
            cta: "Apply Now",
            link: "/coaching"
        },
        {
            id: 1,
            title: "The JayProtocol™",
            price: "$197 / mo",
            desc: "The core system for self-sufficient athletes who need elite programming.",
            features: ["Monthly Training Blocks", "Macro Guidance", "Community Access", "Weekly Check-ins"],
            icon: <FileCheck size={24} />,
            cta: "Join The Team",
            link: "/coaching"
        },
        {
            id: 2,
            title: "Blueprints",
            price: "$47 One-Time",
            desc: "Standalone programs for specific outcomes (Hypertrophy, Fat Loss).",
            features: ["8-Week Program", "Video Library", "Nutrition Guide", "Lifetime Access"],
            icon: <Users size={24} />,
            cta: "View Resources",
            link: "/resources"
        }
    ];

    return (
        <section className="section" id="onboarding">
            <div className="container">
                <div style={{ textAlign: "center", marginBottom: "5rem" }}>
                    <div className="mono" style={{ color: "var(--accent)", fontSize: "0.8rem", marginBottom: "1rem", letterSpacing: "0.2em" }}>CHOOSE YOUR PATH</div>
                    <h2 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", marginBottom: "1.5rem" }}>System Entry</h2>
                    <p style={{ maxWidth: "500px", margin: "0 auto", color: "var(--text-secondary)" }}>
                        Three tiers of engagement. Same biological engineering.
                    </p>
                </div>

                <div className="grid grid-cols-3" style={{ gap: "2rem" }}>
                    {tiers.map((tier, idx) => (
                        <motion.div
                            key={tier.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="glass-lab"
                            style={{
                                padding: "2rem",
                                display: "flex",
                                flexDirection: "column",
                                border: idx === 0 ? "1px solid var(--accent)" : "1px solid var(--border)",
                                borderRadius: "8px",
                                position: "relative",
                                background: idx === 0 ? "radial-gradient(circle at top right, rgba(255,59,48,0.05), transparent)" : "transparent"
                            }}
                        >
                            {idx === 0 && (
                                <div style={{
                                    position: "absolute",
                                    top: "0",
                                    right: "0",
                                    background: "var(--accent)",
                                    color: "white",
                                    fontSize: "0.6rem",
                                    padding: "0.2rem 0.6rem",
                                    fontWeight: "bold",
                                    letterSpacing: "0.1em"
                                }}>
                                    LIMITED
                                </div>
                            )}

                            <div style={{ marginBottom: "1.25rem", color: idx === 0 ? "var(--accent)" : "white" }}>
                                {tier.icon}
                            </div>

                            <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>{tier.title}</h3>
                            <div className="mono" style={{ fontSize: "1.1rem", color: idx === 0 ? "var(--accent)" : "white", marginBottom: "1.25rem" }}>
                                {tier.price}
                            </div>

                            <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "1.5rem", lineHeight: "1.5" }}>
                                {tier.desc}
                            </p>

                            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2rem 0", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                                {tier.features.map((feature, i) => (
                                    <li key={i} style={{ display: "flex", alignItems: "center", gap: "0.75rem", fontSize: "0.8rem", color: "var(--text-dim)" }}>
                                        <div style={{ width: "4px", height: "4px", background: idx === 0 ? "var(--accent)" : "var(--text-tertiary)", borderRadius: "50%", flexShrink: 0 }} />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <a
                                href={tier.link}
                                className={idx === 0 ? 'btn btn-primary' : 'btn btn-outline'}
                                style={{
                                    marginTop: "auto",
                                    width: "100%",
                                    padding: "0.75rem 1rem",
                                    fontSize: "0.80rem"
                                }}
                            >
                                {tier.cta}
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
