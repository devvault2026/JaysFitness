"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function Authority() {
    return (
        <section className="section" id="about">
            <div className="container">
                <div className="grid grid-cols-2" style={{ alignItems: "center", gap: "6rem" }}>
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        style={{ position: "relative" }}
                    >
                        <div style={{ position: "absolute", top: "-2rem", left: "-2rem", color: "var(--accent)", opacity: 0.2 }}>
                            <Quote size={120} />
                        </div>
                        <h2 style={{ fontSize: "4rem", marginBottom: "2rem", position: "relative" }}>
                            Discipline <br />
                            <span style={{ color: "var(--accent)" }}>&gt;</span> Motivation
                        </h2>
                        <div style={{ fontSize: "1.1rem", color: "var(--text-dim)", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                            <p>
                                I don&apos;t sell quick fixes. I don&apos;t sell shortcuts. I sell a standard of living that demands excellence in every area of your life.
                            </p>
                            <p>
                                My name is Jaden Acquaah, and I built Jay&apos;s Fitness on a single premise: <strong>Results are earned, never given.</strong> Whether you&apos;re an executive looking to reclaim your vitality or an athlete chasing an elite physique, my methodology combines cold, hard science with the psychological grit required to sustain it.
                            </p>
                            <p style={{ color: "white", fontWeight: "bold" }}>
                                We don&apos;t just change your body. We change your identity.
                            </p>
                        </div>

                        <div style={{ marginTop: "3rem", display: "flex", gap: "3rem" }}>
                            <div>
                                <div style={{ fontSize: "1.5rem", fontWeight: "bold", fontFamily: "var(--font-display)" }}>Certified</div>
                                <div style={{ fontSize: "0.8rem", opacity: 0.6, textTransform: "uppercase" }}>NASM-CPT / PN-1</div>
                            </div>
                            <div>
                                <div style={{ fontSize: "1.5rem", fontWeight: "bold", fontFamily: "var(--font-display)" }}>Specialized</div>
                                <div style={{ fontSize: "0.8rem", opacity: 0.6, textTransform: "uppercase" }}>Physique Arch / Nutrition</div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        style={{ position: "relative" }}
                    >
                        <div style={{
                            width: "100%",
                            aspectRatio: "1/1",
                            background: "var(--surface-2)",
                            borderRadius: "50%",
                            overflow: "hidden",
                            border: "8px solid var(--surface-1)",
                            boxShadow: "0 0 0 1px rgba(255,255,255,0.05)"
                        }}>
                            <img
                                src="https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1974&auto=format&fit=crop"
                                alt="Jaden Acquaah"
                                style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(100%) contrast(110%)" }}
                            />
                        </div>
                        {/* Floating Badge */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            style={{
                                position: "absolute",
                                bottom: "10%",
                                right: "0",
                                width: "120px",
                                height: "120px",
                                background: "var(--accent)",
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                textAlign: "center",
                                padding: "1rem",
                                fontSize: "0.7rem",
                                fontWeight: "bold",
                                textTransform: "uppercase",
                                letterSpacing: "0.1em",
                                lineHeight: "1.2",
                                boxShadow: "0 10px 30px rgba(230, 57, 70, 0.4)"
                            }}
                        >
                            Elite Performance Lab
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
