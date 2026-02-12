"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Zap, Layers, BarChart, Shield, ArrowRight } from "lucide-react";

const steps = [
    {
        id: "01",
        title: "Assessment",
        desc: "We don't guess. We audit 40+ biometric markers to build your baseline.",
        icon: <Search size={32} />,
        stat: "100% Data Bound"
    },
    {
        id: "02",
        title: "Metabolic Targeting",
        desc: "Custom nutrition architecture matched to your specific metabolic rate.",
        icon: <Zap size={32} />,
        stat: "Fat Loss Accelerated"
    },
    {
        id: "03",
        title: "Strength Architecture",
        desc: "Progressive overload programming designed for hypertrophy and power.",
        icon: <Layers size={32} />,
        stat: "Strength Guaranteed"
    },
    {
        id: "04",
        title: "Data Feedback",
        desc: "Weekly adjustments based on your check-in data. No plateaus.",
        icon: <BarChart size={32} />,
        stat: "Real-Time Adjustments"
    },
    {
        id: "05",
        title: "Recovery",
        desc: "Sleep and stress management protocols to force adaptation.",
        icon: <Shield size={32} />,
        stat: "Peak Performance"
    }
];

export default function PerformanceStack() {
    const [activeStep, setActiveStep] = useState(0);

    return (
        <section className="section" id="method">
            <div className="container">
                <div style={{ textAlign: "center", marginBottom: "4rem" }}>
                    <h2 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", marginBottom: "1rem" }}>The 5-Step Method</h2>
                    <p style={{ color: "var(--text-secondary)" }}>Interactive System Breakdown. Select a phase to explore.</p>
                </div>

                <div className="grid grid-cols-2" style={{ gap: "2rem" }}>
                    {/* Interactive List */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                        {steps.map((step, idx) => (
                            <motion.div
                                key={step.id}
                                onClick={() => setActiveStep(idx)}
                                style={{
                                    padding: "1.25rem",
                                    cursor: "pointer",
                                    borderRadius: "4px",
                                    border: `1px solid ${activeStep === idx ? 'var(--accent)' : 'rgba(255,255,255,0.05)'}`,
                                    background: activeStep === idx ? 'rgba(255,59,48,0.05)' : 'transparent',
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    transition: "all 0.2s"
                                }}
                                whileHover={{ x: 10, backgroundColor: "rgba(255,255,255,0.03)" }}
                            >
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                                    <span className="mono" style={{ color: activeStep === idx ? "var(--accent)" : "var(--text-tertiary)" }}>
                                        {step.id}
                                    </span>
                                    <h4 style={{ fontSize: "1rem", color: activeStep === idx ? "white" : "var(--text-secondary)", margin: 0 }}>
                                        {step.title}
                                    </h4>
                                </div>
                                <div className="hide-mobile">
                                    {activeStep === idx && <ArrowRight size={18} color="var(--accent)" />}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Active Visual Panel */}
                    <div style={{ minHeight: "350px", position: "relative" }}>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeStep}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="glass-lab"
                                style={{
                                    height: "100%",
                                    padding: "2rem",
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "center",
                                    border: "1px solid var(--border)",
                                    background: "linear-gradient(145deg, rgba(20,20,20,0.8), rgba(10,10,10,0.9))"
                                }}
                            >
                                <div style={{ marginBottom: "1.5rem", color: "var(--accent)" }}>
                                    {steps[activeStep].icon}
                                </div>
                                <h3 style={{ marginBottom: "1rem", lineHeight: 1.2 }}>
                                    {steps[activeStep].title}
                                </h3>
                                <p style={{ fontSize: "1rem", color: "var(--text-secondary)", marginBottom: "2rem", lineHeight: 1.6 }}>
                                    {steps[activeStep].desc}
                                </p>
                                <div style={{ marginTop: "auto", paddingTop: "1.5rem", borderTop: "1px solid var(--border)" }}>
                                    <div className="data-label">OUTCOME METRIC</div>
                                    <div style={{ fontSize: "1.25rem", color: "white", fontWeight: 500, marginTop: "0.5rem" }}>
                                        {steps[activeStep].stat}
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
