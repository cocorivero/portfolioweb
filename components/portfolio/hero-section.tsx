"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/i18n/locale-context";
import { profile } from "@/content/profile";
import { HeroBackground } from "./hero-background";

export function HeroSection() {
  const { locale, t } = useLocale();
  const profileData = profile[locale];

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <HeroBackground />
      {/* Background Effects */}
      <div className="absolute inset-0 hero-gradient opacity-90" />
      <motion.div
        animate={{ y: [0, -18, 0], x: [0, 12, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-container/10 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{ y: [0, 14, 0], x: [0, -10, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary-container/10 rounded-full blur-[100px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-label text-secondary-container dark:text-secondary tracking-[0.3em] uppercase text-xs mb-6 font-semibold"
        >
          {/* {t.hero.badge} */}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-headline text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-on-surface leading-tight mb-8"
        >
          {/* {profileData.name} */}
          {/* <br /> */}
          <span className="text-primary-container">{profileData.title}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto text-justify text-on-surface-variant text-lg md:text-xl font-light leading-relaxed mb-12"
        >
          {profileData.summary}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              const id = "projects";
              document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-4 bg-primary-container text-white font-bold rounded hover:opacity-90 transition-all flex items-center gap-2 group"
          >
            {t.hero.viewProjects}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#tech"
            onClick={(e) => {
              e.preventDefault();
              const id = "tech";
              document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-4 glass-card border border-outline-variant/20 text-on-surface font-medium rounded hover:bg-surface-container-high/30 transition-all"
          >
            {t.hero.techSpecs}
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      {/* <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-outline-variant/30 rounded-full flex items-start justify-center p-2"
        >
          <div className="w-1 h-2 bg-primary-container rounded-full" />
        </motion.div>
      </motion.div> */}
    </section>
  );
}
