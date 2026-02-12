"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, Loader2, Sparkles } from "lucide-react";

interface AssessmentResult {
    program: string;
    calories: string;
    protein: string;
    carbs: string;
    fats: string;
}

interface FormData {
    goal: string;
    weight: string;
    experience: string;
    gymAccess: string;
    timeline: string;
}

export default function Assessment() {
    const [step, setStep] = useState(0);
    const [submitting, setSubmitting] = useState(false);
    const [result, setResult] = useState<AssessmentResult | null>(null);
    const [formData, setFormData] = useState<FormData>({
        goal: "",
        weight: "",
        experience: "",
        gymAccess: "",
        timeline: ""
    });

    const nextStep = () => setStep(s => s + 1);
    const prevStep = () => setStep(s => s - 1);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        // Simulate AI Calculation
        setTimeout(() => {
            setResult({
                program: formData.goal === "Fat Loss" ? "Aggressive Shred Protocol" : "Hypertrophy Blueprint",
                calories: formData.goal === "Fat Loss" ? "2,200 kcal" : "3,100 kcal",
                protein: "220g",
                carbs: "250g",
                fats: "70g"
            });
            setSubmitting(false);
        }, 2500);
    };

    const steps = [
        {
            title: "What is your main objective?",
            field: "goal" as keyof FormData,
            options: ["Fat Loss", "Muscle Gain", "Body Recomp", "Athletic Performance"]
        },
        {
            title: "Your current weight (lbs)?",
            field: "weight" as keyof FormData,
            type: "number"
        },
        {
            title: "Experience level?",
            field: "experience" as keyof FormData,
            options: ["Beginner (<1yr)", "Intermediate (1-3yrs)", "Advanced (3yrs+)"]
        },
        {
            title: "Where do you train?",
            field: "gymAccess" as keyof FormData,
            options: ["Commercial Gym", "Home Gym", "Minimal Equipment", "Bodyweight Only"]
        },
        {
            title: "Target timeline?",
            field: "timeline" as keyof FormData,
            options: ["ASAP (8-12 weeks)", "Sustainable (6 months)", "Life Transformation"]
        }
    ];

    return (
        <section className="section" id="assessment" style={{ background: "var(--surface-1)" }}>
            <div className="container">
                <div style={{ maxWidth: "800px", margin: "0 auto" }}>
                    <div style={{ textAlign: "center", marginBottom: "3rem" }}>
                        <h2 style={{ fontSize: "3rem", marginBottom: "1rem" }}>AI Fitness Assessment</h2>
                        <p>Get a data-driven baseline for your transformation in 60 seconds.</p>
                    </div>

                    <div className="glass" style={{ padding: "3rem", borderRadius: "var(--border-radius-lg)", position: "relative", minHeight: "450px" }}>
                        <AnimatePresence mode="wait">
                            {!result && !submitting ? (
                                <motion.div
                                    key={step}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div style={{ marginBottom: "2rem" }}>
                                        <div style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.2em", color: "var(--accent)", marginBottom: "0.5rem" }}>
                                            Step {step + 1} of {steps.length}
                                        </div>
                                        <h3 style={{ fontSize: "2rem" }}>{steps[step].title}</h3>
                                    </div>

                                    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                                        {steps[step].options ? (
                                            steps[step].options.map(opt => (
                                                <button
                                                    key={opt}
                                                    onClick={() => {
                                                        setFormData({ ...formData, [steps[step].field]: opt });
                                                        if (step < steps.length - 1) nextStep();
                                                    }}
                                                    style={{
                                                        padding: "1.25rem",
                                                        background: formData[steps[step].field] === opt ? "var(--accent)" : "rgba(255,255,255,0.05)",
                                                        border: "1px solid rgba(255,255,255,0.1)",
                                                        borderRadius: "8px",
                                                        color: "white",
                                                        textAlign: "left",
                                                        cursor: "pointer",
                                                        fontSize: "1rem",
                                                        transition: "var(--transition-smooth)"
                                                    }}
                                                >
                                                    {opt}
                                                </button>
                                            ))
                                        ) : (
                                            <div>
                                                <input
                                                    type="number"
                                                    placeholder="e.g. 185"
                                                    autoFocus
                                                    value={formData[steps[step].field]}
                                                    onChange={(e) => setFormData({ ...formData, [steps[step].field]: e.target.value })}
                                                    style={{
                                                        padding: "1.25rem",
                                                        background: "rgba(255,255,255,0.05)",
                                                        border: "1px solid rgba(255,255,255,0.1)",
                                                        borderRadius: "8px",
                                                        color: "white",
                                                        width: "100%",
                                                        fontSize: "1.5rem",
                                                        marginBottom: "2rem"
                                                    }}
                                                />
                                                <button className="btn btn-primary" style={{ width: "100%" }} onClick={nextStep}>
                                                    Next Step <ChevronRight size={20} />
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    <div style={{ marginTop: "2rem", display: "flex", justifyContent: "flex-start" }}>
                                        {step > 0 && (
                                            <button onClick={prevStep} style={{ background: "none", border: "none", color: "var(--text-dim)", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                                <ChevronLeft size={16} /> Back
                                            </button>
                                        )}
                                    </div>
                                </motion.div>
                            ) : submitting ? (
                                <motion.div
                                    key="submitting"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "350px", textAlign: "center" }}
                                >
                                    <Loader2 size={64} className="animate-spin" style={{ color: "var(--accent)", marginBottom: "2rem" }} />
                                    <h3 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Analyzing Your Profile...</h3>
                                    <p>Our algorithms are calculating your optimal macro split and training block based on Jaden&apos;s methodology.</p>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="result"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    style={{ textAlign: "center" }}
                                >
                                    <div style={{ width: "80px", height: "80px", background: "rgba(230, 57, 70, 0.1)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 2rem" }}>
                                        <Sparkles size={40} color="var(--accent)" />
                                    </div>
                                    <h3 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>Strategic Roadmap Ready</h3>
                                    <p style={{ marginBottom: "2rem" }}>We&apos;ve identified the perfect path for your {formData.goal} goal.</p>

                                    <div style={{ background: "rgba(0,0,0,0.3)", padding: "2rem", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.05)", marginBottom: "2rem", textAlign: "left" }}>
                                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
                                            <div>
                                                <div style={{ fontSize: "0.75rem", textTransform: "uppercase", opacity: 0.5 }}>Recommended Program</div>
                                                <div style={{ fontSize: "1.25rem", fontWeight: "bold", color: "var(--accent)" }}>{result?.program}</div>
                                            </div>
                                            <div>
                                                <div style={{ fontSize: "0.75rem", textTransform: "uppercase", opacity: 0.5 }}>Est. Daily Calories</div>
                                                <div style={{ fontSize: "1.25rem", fontWeight: "bold" }}>{result?.calories}</div>
                                            </div>
                                        </div>

                                        <div style={{ marginTop: "2rem", filter: "blur(8px)", opacity: 0.3, pointerEvents: "none" }}>
                                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
                                                <span>Protein: {result?.protein}</span>
                                                <span>Carbs: {result?.carbs}</span>
                                                <span>Fats: {result?.fats}</span>
                                            </div>
                                            <div style={{ height: "4px", background: "white", width: "100%" }} />
                                        </div>
                                        <div style={{ textAlign: "center", marginTop: "-1.5rem", position: "relative" }}>
                                            <span style={{ background: "rgba(0,0,0,0.8)", padding: "0.25rem 1rem", borderRadius: "20px", fontSize: "0.75rem", fontWeight: "bold", border: "1px solid var(--accent)" }}>Results Locked</span>
                                        </div>
                                    </div>

                                    <div style={{ background: "var(--surface-3)", padding: "2rem", borderRadius: "12px", textAlign: "center" }}>
                                        <p style={{ color: "white", marginBottom: "1.5rem" }}>Enter your email to unlock your full macro breakdown and 7-day starter guide.</p>
                                        <div style={{ display: "flex", gap: "1rem" }}>
                                            <input
                                                type="email"
                                                placeholder="your@email.com"
                                                style={{ flex: 1, padding: "1rem", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(0,0,0,0.5)", color: "white" }}
                                            />
                                            <button className="btn btn-primary" onClick={handleSubmit}>Unlock Now</button>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
        </section>
    );
}
