"use client";

import { motion } from "framer-motion";
import { ArrowDown, Cpu } from "lucide-react";

export default function Hero() {
    return (
        <section className="section" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", paddingBottom: "5rem", paddingTop: "8rem" }}>
            {/* Background Gradient */}
            <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                background: `radial-gradient(circle at 75% 30%, rgba(255, 59, 48, 0.05) 0%, transparent 40%), linear-gradient(180deg, rgba(3,3,3,1) 0%, rgba(10,10,10,1) 100%)`,
                zIndex: -1
            }} />

            <div className="container">
                <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative" }}>

                    {/* TOP TAGLINE */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "1rem",
                            marginBottom: "1rem",
                            opacity: 0.6
                        }}
                    >
                        <div style={{ width: "6px", height: "6px", background: "var(--accent)", borderRadius: "50%", boxShadow: "0 0 10px var(--accent)" }} />
                        <span className="mono" style={{ fontSize: "0.7rem", letterSpacing: "0.2em", color: "var(--accent)" }}>ACCEPTING NEW CLIENTS</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        style={{ marginBottom: "2rem" }}
                    >
                        Your Physique. <br />
                        <span style={{ color: "var(--text-tertiary)" }}>Re-Engineered.</span>
                    </motion.h1>

                    <div className="grid grid-cols-2" style={{ marginTop: "2rem" }}>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                        >
                            <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)", marginBottom: "3rem", maxWidth: "480px", lineHeight: "1.6" }}>
                                Stop guessing. Start executing. We use data-driven protocols to build elite physiques for high-performing individuals.
                            </p>

                            <div className="flex-responsive" style={{ marginTop: "2rem" }}>
                                <a href="/coaching" className="btn-primary" style={{ padding: "1rem 2rem", fontSize: "0.9rem", textDecoration: "none", color: "white" }}>
                                    Start Your Transformation
                                </a>
                                <a href="#video-briefing" style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.5rem",
                                    color: "var(--text-secondary)",
                                    textDecoration: "none",
                                    fontSize: "0.8rem",
                                    letterSpacing: "0.1em",
                                    textTransform: "uppercase"
                                }}>
                                    <div style={{
                                        width: "30px",
                                        height: "30px",
                                        borderRadius: "50%",
                                        border: "1px solid var(--border-light)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center"
                                    }}>
                                        <div style={{ width: "0", height: "0", borderTop: "4px solid transparent", borderBottom: "4px solid transparent", borderLeft: "6px solid white", marginLeft: "2px" }}></div>
                                    </div>
                                    System Briefing
                                </a>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4, duration: 1 }}
                            className="hide-mobile"
                            style={{ position: "relative" }}
                        >
                            {/* TECH VISUAL */}
                            <div style={{
                                position: "absolute",
                                top: "-4rem",
                                right: "0",
                                width: "100%",
                                height: "140%",
                                background: "radial-gradient(circle, rgba(255,59,48,0.03) 0%, transparent 60%)",
                                zIndex: -1
                            }} />

                            <div style={{
                                borderLeft: "1px solid var(--border)",
                                paddingLeft: "2rem",
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center",
                                height: "100%"
                            }}>
                                <div className="mono" style={{ fontSize: "0.7rem", color: "var(--text-tertiary)", marginBottom: "1rem" }}>METRIC: LEAN TISSUE ACCRETION</div>
                                <div style={{ fontSize: "4rem", fontWeight: "300", fontFamily: "var(--font-display)", lineHeight: "1", marginBottom: "0.5rem" }}>
                                    +14.2<span style={{ fontSize: "1.5rem", color: "var(--accent)" }}>lbs</span>
                                </div>
                                <div style={{ height: "2px", width: "100px", background: "var(--accent)", marginBottom: "2rem" }} />

                                <div className="mono" style={{ fontSize: "0.7rem", color: "var(--text-tertiary)", marginBottom: "1rem" }}>METRIC: SYSTEMIC INFLAMMATION</div>
                                <div style={{ fontSize: "4rem", fontWeight: "300", fontFamily: "var(--font-display)", lineHeight: "1" }}>
                                    -42<span style={{ fontSize: "1.5rem", color: "#00FF88" }}>%</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    <div style={{
                        position: "absolute",
                        bottom: "-6rem",
                        left: "50%",
                        transform: "translateX(-50%)",
                        opacity: 0.3
                    }}>
                        <ArrowDown size={24} color="white" />
                    </div>

                </div>
            </div>
        </section>
    );
}
