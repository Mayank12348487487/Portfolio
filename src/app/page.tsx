import { About } from "@/components/About";
import { Achievements } from "@/components/Achievements";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ParticlePortrait } from "@/components/ParticlePortrait";
import { Hero } from "@/components/Hero";
import { ImpactAndExperience } from "@/components/ImpactAndExperience";
import { JourneyInterlude } from "@/components/JourneyInterlude";
import { MotionProvider } from "@/components/MotionContext";
import { MotionControls } from "@/components/MotionControls";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { ProofStrip } from "@/components/ProofStrip";
import { Skills } from "@/components/Skills";

export default function HomePage() {
  return (
    <MotionProvider>
      <ParticlePortrait />
      <Navbar />
      <main id="main-content" className="relative z-[2]">
        <Hero />
        <ProofStrip />
        <About />
        <Projects />
        <Skills />
        <ImpactAndExperience />
        <Achievements />
        <JourneyInterlude />
        <Contact />
      </main>
      <Footer />
      <MotionControls />
    </MotionProvider>
  );
}
