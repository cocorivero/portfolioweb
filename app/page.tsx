"use client";

import { Navigation } from "@/components/portfolio/navigation"
import { HeroSection } from "@/components/portfolio/hero-section"
import { AboutSection } from "@/components/portfolio/about-section"
import { ProjectsSection } from "@/components/portfolio/projects-section"
import { TechStackSection } from "@/components/portfolio/tech-stack-section"
import { ExecutionCycleSection } from "@/components/portfolio/execution-cycle-section"
import { BuildWithAISection } from "@/components/portfolio/build-with-ai-section"
import { TrajectorySection } from "@/components/portfolio/trajectory-section"
import { ContactSection } from "@/components/portfolio/contact-section"
import { Footer } from "@/components/portfolio/footer"
import { motion } from "framer-motion";
import { useLocale } from "@/i18n/locale-context";

export default function PortfolioPage() {
  const { locale } = useLocale();

  return (
    <motion.main
      key={locale}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="min-h-screen bg-surface"
    >
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <TechStackSection />
      <ExecutionCycleSection />
      <BuildWithAISection />
      <TrajectorySection />
      <ContactSection />
      <Footer />
    </motion.main>
  );
}
