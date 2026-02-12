"use client";

import { motion } from "framer-motion";
import Link from 'next/link';
import { Instagram, Twitter, Youtube, ArrowUpRight } from "lucide-react";

export default function Footer() {
    return (
        <footer style={{ background: "var(--surface-1)", paddingTop: "8rem", paddingBottom: "4rem", position: "relative", overflow: "hidden", borderTop: "1px solid var(--border)" }}>
            {/* Background Loop Ticker */}
            <div style={{
                position: "absolute",
                top: "10%",
                left: 0,
                width: "100%",
                overflow: "hidden",
                opacity: 0.03,
                userSelect: "none",
                pointerEvents: "none",
                zIndex: 0
            }}>
                <motion.div
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 30
                    }}
                    style={{
                        display: "flex",
                        whiteSpace: "nowrap",
                        width: "fit-content"
                    }}
                >
                    {[...Array(4)].map((_, i) => (
                        <div key={i} style={{ display: "flex" }}>
                            <span style={{
                                fontSize: "16vw",
                                fontFamily: "var(--font-display)",
                                fontWeight: 900,
                                color: "white",
                                marginRight: "4rem",
                                lineHeight: 1
                            }}>
                                DOMINANCE
                            </span>
                            <span style={{
                                fontSize: "16vw",
                                fontFamily: "var(--font-display)",
                                fontWeight: 900,
                                color: "transparent",
                                WebkitTextStroke: "2px rgba(255,255,255,0.3)",
                                marginRight: "4rem",
                                lineHeight: 1
                            }}>
                                EXECUTION
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>

            <div className="container">
                {/* BIG CTA SECTION */}
                <div style={{ textAlign: "center", marginBottom: "8rem", position: "relative", zIndex: 1 }}>
                    <h2 style={{ fontSize: "clamp(3rem, 8vw, 6rem)", marginBottom: "2rem", lineHeight: 0.9 }}>
                        Ready to <span style={{ color: "var(--accent)" }}>Begin?</span>
                    </h2>
                    <p style={{ fontSize: "1.2rem", maxWidth: "500px", margin: "0 auto 3rem", color: "var(--text-secondary)" }}>
                        Join the high-performers building their ultimate physique.
                    </p>
                    <Link href="/coaching" className="btn-primary" style={{
                        display: "inline-flex",
                        padding: "1.5rem 3rem",
                        fontSize: "1rem",
                        textDecoration: "none"
                    }}>
                        Start Your Transformation
                    </Link>
                </div>

                {/* FOOTER GRID */}
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "4rem",
                    borderTop: "1px solid var(--border)",
                    paddingTop: "4rem"
                }}>

                    {/* BRAND COLUMN */}
                    <div style={{ gridColumn: "span 2" }}>
                        <div style={{ display: "flex", flexDirection: "column", marginBottom: "1.5rem" }}>
                            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.5rem", color: "white" }}>
                                JAYPROTOCOL<span style={{ color: "var(--accent)" }}>™</span>
                            </span>
                            <span className="mono" style={{ fontSize: "0.7rem", color: "var(--text-tertiary)" }}>
                                PERFORMANCE ENGINEERING LTD.
                            </span>
                        </div>
                        <p style={{ fontSize: "0.95rem", maxWidth: "350px", marginBottom: "2rem", color: "var(--text-secondary)" }}>
                            We don't sell coaching. We sell biological certainty. <br />
                            London based. Operational worldwide.
                        </p>
                        <div style={{ display: "flex", gap: "1rem" }}>
                            {[Instagram, Twitter, Youtube].map((Icon, i) => (
                                <a key={i} href="#" style={{
                                    width: "40px",
                                    height: "40px",
                                    background: "var(--surface-2)",
                                    border: "1px solid var(--border)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "white",
                                    borderRadius: "2px",
                                    transition: "background 0.2s"
                                }}>
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* NAVIGATION COLUMNS */}
                    <div>
                        <h4 style={{ fontSize: "0.75rem", marginBottom: "1.5rem", color: "var(--text-tertiary)", letterSpacing: "0.1em" }}>SYSTEM ACCESS</h4>
                        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            <Link href="/method" className="footer-link">Methodology</Link>
                            <Link href="/transformations" className="footer-link">Outcome Data</Link>
                            <Link href="/coaching" className="footer-link">Pricing Models</Link>
                        </div>
                    </div>

                    <div>
                        <h4 style={{ fontSize: "0.75rem", marginBottom: "1.5rem", color: "var(--text-tertiary)", letterSpacing: "0.1em" }}>INTELLIGENCE</h4>
                        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            <Link href="/resources" className="footer-link">Blueprints</Link>
                            <Link href="/workouts" className="footer-link">Digital Assets</Link>
                            <Link href="/blog" className="footer-link">Research</Link>
                        </div>
                    </div>

                </div>

                {/* BOTTOM BAR */}
                <div style={{
                    marginTop: "6rem",
                    paddingTop: "2rem",
                    borderTop: "1px solid var(--border)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "1rem"
                }}>
                    <div className="mono" style={{ fontSize: "0.7rem", color: "var(--text-tertiary)" }}>
                        © {new Date().getFullYear()} JAYPROTOCOL™. SYSTEM V4.0
                    </div>
                    <div style={{ display: "flex", gap: "2rem" }}>
                        <Link href="#" className="mono" style={{ fontSize: "0.7rem", color: "var(--text-tertiary)", textDecoration: "none" }}>PRIVACY</Link>
                        <Link href="#" className="mono" style={{ fontSize: "0.7rem", color: "var(--text-tertiary)", textDecoration: "none" }}>TERMS</Link>
                    </div>
                </div>
            </div>

            {/* Inline Styles for Footer Links to ensure no hydration mismatch issues or CSS lag */}
            <style jsx global>{`
        .footer-link {
          font-family: var(--font-body);
          font-size: 0.9rem;
          color: var(--text-secondary);
          text-decoration: none;
          transition: color 0.2s;
          display: inline-block;
        }
        .footer-link:hover {
          color: white;
        }
      `}</style>
        </footer>
    );
}
