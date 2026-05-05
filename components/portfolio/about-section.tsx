"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Cpu } from "lucide-react";
import { useLocale } from "@/i18n/locale-context";
import { profile } from "@/content/profile";

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { locale, t } = useLocale();
  const profileData = profile[locale];

  return (
    <section className="py-32 bg-surface-container-lowest" id="about" ref={ref}>
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-block px-3 py-1 bg-primary-container/10 border border-primary-container/20 rounded-full">
              <span className="text-primary-container text-xs font-bold uppercase tracking-widest">
                {t.about.badge}
              </span>
            </div>

            <h2 className="font-headline text-4xl md:text-5xl font-bold text-on-surface tracking-tight">
              {t.about.title}
            </h2>

            <p className="text-on-surface-variant text-lg leading-relaxed">{t.about.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8">
              <div className="space-y-2">
                <div className="text-[10px] uppercase tracking-widest font-bold text-outline">
                  {t.about.locationLabel}
                </div>
                <div className="font-medium text-secondary">{profileData.location}</div>
              </div>

              <div className="space-y-2">
                <div className="text-[10px] uppercase tracking-widest font-bold text-outline">{t.about.emailLabel}</div>
                <div className="font-medium text-secondary">{profileData.email}</div>
              </div>

              <div className="space-y-2">
                <div className="text-[10px] uppercase tracking-widest font-bold text-outline">{t.about.phoneLabel}</div>
                <div className="font-medium text-secondary">{profileData.phone}</div>
              </div>

              <div className="space-y-2">
                <div className="text-[10px] uppercase tracking-widest font-bold text-outline">
                  {t.about.languagesLabel}
                </div>
                <div className="font-medium text-secondary">
                  {profileData.languages.map((language) => `${language.name} • ${language.level}`).join(", ")}
                </div>
              </div>
            </div>

            {/* <div className="grid grid-cols-2 gap-8 pt-4">
              <div>
                <div className="text-3xl font-black text-secondary-container mb-1">98%</div>
                <div className="text-xs uppercase tracking-tighter font-bold text-outline">{t.about.modelAccuracy}</div>
              </div>
              <div>
                <div className="text-3xl font-black text-primary-container mb-1">12+</div>
                <div className="text-xs uppercase tracking-tighter font-bold text-outline">{t.about.deployments}</div>
              </div>
            </div> */}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square glass-card rounded-xl border border-outline-variant/15 overflow-hidden group">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAM21AZs2Pb3M7Nh10OQSHZ3zn4Uw7cesuKJQRlbBPYvksxUGOimy5-5-XxQS5IJFhpo8ophicUJcCLSWh7DE0JVGT-Vu6ZhcWMBN2Tqvom_pZceNn6GgC1dCQzP8PJzSDmEjRLHNTC6C3b0fSN5NLPT46k9dCVOUzbG3iB_6BAClIKDkILelS1t3WB2GWTAunhuai7RjFQCuJEOvWaHj3vxksg2Cu0eFAN6py-AIF7Q_aBdB1vg8T5O6aqdV0hAH6agWZNQ-DvLDU"
                alt="Abstract 3D fluid motion graphics in deep blue and iridescent cyan lighting representing flowing data and artificial intelligence"
                className="w-full h-full object-cover opacity-80 dark:opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-linear-to-t from-surface to-transparent opacity-80" />
            </div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-10 -left-10 glass-card p-6 rounded-lg border border-outline-variant/30 shadow-2xl hidden md:block"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded bg-primary-container flex items-center justify-center">
                  <Cpu className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold text-on-surface uppercase">{t.about.neuralCore}</div>
                  <div className="text-xs text-secondary-container tracking-widest">{t.about.activeSession}</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
