import { HeroSection } from "@/components/landing/HeroSection";
import { BentoGrid } from "@/components/landing/BentoGrid";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      <HeroSection />
      <BentoGrid />
      
      <footer className="py-10 border-t border-white/10 text-center text-sm text-gray-600">
        <p>© {new Date().getFullYear()} Bharat-Insight. High-Performance Analytics.</p>
      </footer>
    </main>
  );
}
