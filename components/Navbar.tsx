"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Dna, Menu, X } from "lucide-react";

export default function Navbar() {
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Lock body scroll when menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isMobileMenuOpen]);

    const navItems = [
        { name: "Method", path: "/method", id: "01" },
        { name: "Proof", path: "/transformations", id: "02" },
        { name: "Coaching", path: "/coaching", id: "03" },
        { name: "Resources", path: "/resources", id: "04" },
        { name: "Intel", path: "/blog", id: "05" },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100%",
                    zIndex: 1000,
                    background: "rgba(5, 5, 5, 0.85)",
                    backdropFilter: "blur(12px)",
                    borderBottom: "1px solid rgba(255,255,255,0.08)"
                }}
            >
                <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "stretch", height: "80px" }}>

                    {/* LOGO AREA */}
                    <div style={{ display: "flex", alignItems: "center", paddingRight: "2rem" }}>
                        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.75rem" }} onClick={() => setIsMobileMenuOpen(false)}>
                            <div style={{
                                width: "32px",
                                height: "32px",
                                background: "var(--accent)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                borderRadius: "2px"
                            }}>
                                <Dna size={18} color="white" />
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
                                <span style={{
                                    fontFamily: "var(--font-display)",
                                    fontWeight: 800,
                                    fontSize: "1.2rem",
                                    letterSpacing: "-0.02em",
                                    color: "white"
                                }}>
                                    JAYPROTOCOL<span style={{ color: "var(--accent)" }}>™</span>
                                </span>
                            </div>
                        </Link>
                    </div>

                    {/* DESKTOP NAV */}
                    <div className="hide-mobile" style={{ display: "flex", alignItems: "center", gap: "2.5rem", height: "100%" }}>
                        {navItems.map((item) => {
                            const isActive = pathname === item.path;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.path}
                                    style={{
                                        position: "relative",
                                        height: "100%",
                                        display: "flex",
                                        alignItems: "center",
                                        textDecoration: "none",
                                    }}
                                >
                                    <span style={{
                                        fontFamily: "var(--font-body)",
                                        fontSize: "0.9rem",
                                        fontWeight: 500,
                                        color: isActive ? "white" : "rgba(255,255,255,0.6)",
                                        textTransform: "uppercase",
                                        letterSpacing: "0.05em",
                                        transition: "color 0.2s"
                                    }}>
                                        {item.name}
                                    </span>

                                    {isActive && (
                                        <motion.div
                                            layoutId="navbar-indicator"
                                            style={{
                                                position: "absolute",
                                                bottom: "1.5rem",
                                                left: "50%",
                                                transform: "translateX(-50%)",
                                                width: "4px",
                                                height: "4px",
                                                borderRadius: "50%",
                                                background: "var(--accent)"
                                            }}
                                        />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {/* RIGHT ACTION - DESKTOP */}
                    <div className="hide-mobile" style={{ display: "flex", alignItems: "center", borderLeft: "1px solid rgba(255,255,255,0.08)", paddingLeft: "2rem" }}>
                        <Link href="/coaching" className="btn-primary" style={{
                            height: "44px",
                            padding: "0 1.5rem",
                            fontSize: "0.8rem",
                            borderRadius: "0",
                            letterSpacing: "0.1em",
                            background: "var(--accent)",
                            color: "white",
                            border: "none",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            textDecoration: "none",
                            clipPath: "polygon(10% 0, 100% 0, 100% 80%, 90% 100%, 0 100%, 0 20%)"
                        }}>
                            APPLY ACCESS <ArrowRight size={14} />
                        </Link>
                    </div>

                    {/* MOBILE HAMBURGER */}
                    <div className="show-mobile-only" style={{ display: "flex", alignItems: "center" }}>
                        <div
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            style={{ padding: "1rem", cursor: "pointer", color: "white" }}
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </div>
                    </div>

                </div>
            </motion.nav>

            {/* MOBILE MENU OVERLAY */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        style={{
                            position: "fixed",
                            top: "80px",
                            left: 0,
                            width: "100%",
                            height: "calc(100vh - 80px)",
                            background: "var(--background)",
                            zIndex: 999,
                            padding: "2rem",
                            display: "flex",
                            flexDirection: "column",
                            gap: "2rem",
                            overflowY: "auto"
                        }}
                    >
                        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                            {navItems.map((item, idx) => (
                                <Link
                                    key={item.name}
                                    href={item.path}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    style={{
                                        fontSize: "2rem",
                                        fontWeight: 800,
                                        color: "white",
                                        textDecoration: "none",
                                        textTransform: "uppercase",
                                        borderBottom: "1px solid var(--border)",
                                        paddingBottom: "1rem",
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center"
                                    }}
                                >
                                    {item.name}
                                    <ArrowRight size={24} color="var(--text-tertiary)" />
                                </Link>
                            ))}
                        </div>

                        <div style={{ marginTop: "auto" }}>
                            <Link href="/coaching" onClick={() => setIsMobileMenuOpen(false)} className="btn-primary" style={{ width: "100%", justifyContent: "center", padding: "1.5rem" }}>
                                Start Transformation
                            </Link>

                            <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", justifyContent: "center" }}>
                                <span className="mono" style={{ color: "var(--text-tertiary)", fontSize: "0.7rem" }}>
                                    SYSTEM V4.0 // MOBILE INTERFACE
                                </span>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style jsx global>{`
                @media (min-width: 769px) {
                    .show-mobile-only {
                        display: none !important;
                    }
                }
            `}</style>
        </>
    );
}
