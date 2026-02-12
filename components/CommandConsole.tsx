"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Radar, Activity, TrendingUp, AlertTriangle, ChevronRight, BarChart2 } from "lucide-react";

export default function CommandConsole() {
    const [activeTab, setActiveTab] = useState("progressive");

    const tabs = [
        { id: "progressive", label: "Progressive Overload", icon: <TrendingUp size={16} /> },
        { id: "biometrics", label: "Biometric Matrix", icon: <Activity size={16} /> },
        { id: "nutrition", label: "Nutrition Audit", icon: <Radar size={16} /> }
    ];

    return (
        <section className="section" style={{ background: "var(--surface-1)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
            <div className="container">
                <div className="grid grid-cols-2" style={{ gap: "2rem", alignItems: "center" }}>
                    {/* LEFT CONTENT */}
                    <div>
                        <div className="mono" style={{ color: "var(--accent)", fontSize: "0.8rem", marginBottom: "1.5rem", letterSpacing: "0.2em" }}>YOUR HUB</div>
                        <h2 style={{ marginBottom: "1.5rem" }}>Client Dashboard</h2>
                        <p style={{ marginBottom: "2rem" }}>
                            Stop tracking in notes apps. We provide a full-stack dashboard to monitor your lift progression, body composition, and caloric adherence.
                        </p>

                        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "1rem",
                                        padding: "1rem 1.25rem",
                                        background: activeTab === tab.id ? "rgba(255, 59, 48, 0.1)" : "rgba(255,255,255,0.03)",
                                        border: `1px solid ${activeTab === tab.id ? "var(--accent)" : "rgba(255,255,255,0.1)"}`,
                                        color: activeTab === tab.id ? "white" : "var(--text-secondary)",
                                        borderRadius: "4px",
                                        cursor: "pointer",
                                        textAlign: "left",
                                        transition: "all 0.2s"
                                    }}
                                >
                                    <div style={{ color: activeTab === tab.id ? "var(--accent)" : "inherit" }}>
                                        {tab.icon}
                                    </div>
                                    <span style={{ fontSize: "0.9rem", fontWeight: 500 }}>{tab.label}</span>
                                    <div className="hide-mobile" style={{ marginLeft: "auto" }}>
                                        {activeTab === tab.id && <ChevronRight size={16} color="var(--accent)" />}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT INTERACTIVE DASHBOARD */}
                    <div style={{ width: "100%", position: "relative" }}>
                        <div className="glass-lab" style={{
                            padding: "1.5rem",
                            borderRadius: "var(--border-radius-lg)",
                            boxShadow: "0 40px 80px rgba(0,0,0,0.6)",
                            minHeight: "450px",
                            display: "flex",
                            flexDirection: "column",
                            gap: "1.5rem",
                            border: "1px solid var(--border)"
                        }}>
                            {/* DASHBOARD HEADER */}
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "1rem", borderBottom: "1px solid var(--border)" }}>
                                <div className="mono" style={{ fontSize: "0.7rem", opacity: 0.5 }}>DASHBOARD // CLIENT_VIEW</div>
                                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                    <span className="mono" style={{ fontSize: "0.6rem", color: "#00ff88" }}>LIVE</span>
                                    <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#00ff88", boxShadow: "0 0 10px #00ff88" }} />
                                </div>
                            </div>

                            {/* DYNAMIC CONTENT AREA */}
                            <div style={{ flex: 1, position: "relative" }}>
                                <AnimatePresence mode="wait">
                                    {activeTab === "progressive" && (
                                        <motion.div
                                            key="progressive"
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            transition={{ duration: 0.2 }}
                                            style={{ height: "100%", display: "flex", flexDirection: "column", gap: "1rem" }}
                                        >
                                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                                                <h4 className="data-label">Bench Press (1RM)</h4>
                                                <span className="mono" style={{ color: "#00ff88" }}>+15lbs / 4wks</span>
                                            </div>

                                            {/* Graph Visualization */}
                                            <div style={{ flex: 1, background: "rgba(0,0,0,0.2)", borderRadius: "8px", position: "relative", overflow: "hidden", display: "flex", alignItems: "flex-end", padding: "1rem", gap: "0.25rem", minHeight: "150px" }}>
                                                {[40, 45, 42, 55, 60, 68, 75, 80].map((h, i) => (
                                                    <motion.div
                                                        key={i}
                                                        initial={{ height: 0 }}
                                                        animate={{ height: `${h}%` }}
                                                        transition={{ delay: i * 0.1 }}
                                                        style={{ flex: 1, background: i === 7 ? "var(--accent)" : "rgba(255,255,255,0.1)", borderRadius: "2px 2px 0 0" }}
                                                    />
                                                ))}
                                            </div>

                                            <div className="grid grid-cols-2" style={{ gap: "1rem" }}>
                                                <div className="glass-lab" style={{ padding: "1rem" }}>
                                                    <div className="data-label">Volume Load</div>
                                                    <div style={{ fontSize: "1.25rem", fontWeight: "bold" }}>12,450lb</div>
                                                </div>
                                                <div className="glass-lab" style={{ padding: "1rem" }}>
                                                    <div className="data-label">Intensity</div>
                                                    <div style={{ fontSize: "1.25rem", fontWeight: "bold" }}>85%</div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}

                                    {activeTab === "biometrics" && (
                                        <motion.div
                                            key="biometrics"
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            transition={{ duration: 0.2 }}
                                            style={{ height: "100%", display: "flex", flexDirection: "column", gap: "1rem" }}
                                        >
                                            <div className="grid grid-cols-2" style={{ gap: "1rem" }}>
                                                <div className="glass-lab" style={{ padding: "1rem", borderLeft: "2px solid var(--accent)" }}>
                                                    <div className="data-label">Body Fat</div>
                                                    <div style={{ fontSize: "1.5rem", fontWeight: "400" }}>11.2%</div>
                                                    <div className="mono" style={{ fontSize: "0.6rem", color: "#00ff88" }}>DOWN 1.4%</div>
                                                </div>
                                                <div className="glass-lab" style={{ padding: "1rem", borderLeft: "2px solid #00ff88" }}>
                                                    <div className="data-label">Lean Mass</div>
                                                    <div style={{ fontSize: "1.5rem", fontWeight: "400" }}>182lb</div>
                                                    <div className="mono" style={{ fontSize: "0.6rem", color: "#00ff88" }}>UP 2.1LB</div>
                                                </div>
                                            </div>

                                            <div className="glass-lab" style={{ padding: "1.5rem" }}>
                                                <div className="data-label" style={{ marginBottom: "1rem" }}>Sleep Efficiency Trend</div>
                                                <div style={{ height: "4px", background: "rgba(255,255,255,0.1)", width: "100%", position: "relative" }}>
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: "92%" }}
                                                        transition={{ duration: 1 }}
                                                        style={{ height: "100%", background: "#00ff88", boxShadow: "0 0 10px #00ff88" }}
                                                    />
                                                </div>
                                                <div style={{ textAlign: "right", marginTop: "0.5rem", fontSize: "1.25rem" }}>92%</div>
                                            </div>
                                        </motion.div>
                                    )}

                                    {activeTab === "nutrition" && (
                                        <motion.div
                                            key="nutrition"
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            transition={{ duration: 0.2 }}
                                            style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: "1.5rem" }}
                                        >
                                            <div style={{ position: "relative", width: "160px", height: "160px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                                <svg width="160" height="160" style={{ transform: "rotate(-90deg)" }}>
                                                    <circle cx="80" cy="80" r="70" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                                                    <circle cx="80" cy="80" r="70" fill="none" stroke="var(--accent)" strokeWidth="8" strokeDasharray="439" strokeDashoffset="80" strokeLinecap="round" />
                                                </svg>
                                                <div style={{ position: "absolute", textAlign: "center" }}>
                                                    <div style={{ fontSize: "2rem", fontWeight: "bold" }}>2450</div>
                                                    <div className="data-label">KCAL / DAY</div>
                                                </div>
                                            </div>

                                            <div style={{ display: "flex", gap: "1.5rem", width: "100%", justifyContent: "center" }}>
                                                <div style={{ textAlign: "center" }}>
                                                    <div style={{ color: "var(--accent)", fontWeight: "bold", fontSize: "1.1rem" }}>200g</div>
                                                    <div className="data-label" style={{ fontSize: "0.6rem" }}>PRO</div>
                                                </div>
                                                <div style={{ textAlign: "center" }}>
                                                    <div style={{ color: "white", fontWeight: "bold", fontSize: "1.1rem" }}>250g</div>
                                                    <div className="data-label" style={{ fontSize: "0.6rem" }}>CHO</div>
                                                </div>
                                                <div style={{ textAlign: "center" }}>
                                                    <div style={{ color: "white", fontWeight: "bold", fontSize: "1.1rem" }}>65g</div>
                                                    <div className="data-label" style={{ fontSize: "0.6rem" }}>FAT</div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
