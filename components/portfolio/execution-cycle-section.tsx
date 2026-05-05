"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Brush, Terminal, Zap } from "lucide-react";
import { useLocale } from "@/i18n/locale-context";

export function ExecutionCycleSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLocale();

  const steps = [
    {
      icon: Brush,
      title: t.execution.design.title,
      description: t.execution.design.description,
      color: "bg-primary-container",
      shadow: "shadow-[0_0_30px_rgba(0,102,255,0.4)]",
      borderColor: "border-primary-container/20",
      iconColor: "text-white",
    },
    {
      icon: Terminal,
      title: t.execution.dev.title,
      description: t.execution.dev.description,
      color: "bg-secondary-container",
      shadow: "shadow-[0_0_30px_rgba(0,227,253,0.4)]",
      borderColor: "border-secondary-container/20",
      iconColor: "text-surface",
    },
    {
      icon: Zap,
      title: t.execution.refine.title,
      description: t.execution.refine.description,
      color: "bg-tertiary",
      shadow: "shadow-[0_0_30px_rgba(198,196,223,0.4)]",
      borderColor: "border-tertiary/20",
      iconColor: "text-surface",
    },
  ];

  return (
    <section className="py-32 overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="font-headline text-5xl font-black text-on-surface">{t.execution.title}</h2>
        </motion.div>

        <div className="relative flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-px hidden md:block">
            <div className="w-full h-px bg-linear-to-r from-transparent via-primary to-transparent opacity-40" />
            <div className="w-full h-px bg-primary blur-sm opacity-20 absolute top-0 left-0" />
          </div>

          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * index }}
              className={`relative z-10 w-full md:w-1/3 p-8 glass-card border ${step.borderColor} rounded-xl text-center group`}
            >
              <div
                className={`w-16 h-16 ${step.color} rounded-full flex items-center justify-center mx-auto mb-6 ${step.shadow}`}
              >
                <step.icon className={`w-7 h-7 ${step.iconColor}`} />
              </div>

              <h4 className="font-headline text-xl font-bold text-on-surface mb-2">{step.title}</h4>

              <p className="text-on-surface-variant text-sm font-light">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
