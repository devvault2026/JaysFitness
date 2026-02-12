import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PerformanceStack from "@/components/PerformanceStack";
import CommandConsole from "@/components/CommandConsole";
import OutcomeData from "@/components/OutcomeData";
import SystemAccess from "@/components/SystemAccess";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <div style={{ position: "relative", zIndex: 1 }}>
        <PerformanceStack />
        <CommandConsole />
        <OutcomeData />
        <SystemAccess />
        <Footer />
      </div>

      {/* Global Decorative Elements */}
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        background: "radial-gradient(circle at 50% 50%, rgba(230, 57, 70, 0.02) 0%, transparent 80%)",
        zIndex: 0
      }} />

      {/* Grid Overlay */}
      <div style={{
        position: "fixed",
        inset: 0,
        backgroundImage: `linear-gradient(rgba(255,255,255,0.01) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.01) 1px, transparent 1px)`,
        backgroundSize: "100px 100px",
        pointerEvents: "none",
        zIndex: 0
      }} />
    </main>
  );
}
