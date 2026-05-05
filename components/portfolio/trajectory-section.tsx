"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { useLocale } from "@/i18n/locale-context"
import { profile } from "@/content/profile"

export function TrajectorySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { locale, t } = useLocale()
  const profileData = profile[locale]

  const timeline = profileData.experience.map((item, index) => ({
    period: `${item.startDate} — ${item.endDate}`,
    title: `${item.role} @ ${item.company}`,
    description: item.highlights.join(" "),
    active: item.endDate.toLowerCase().includes("present") || item.endDate.toLowerCase().includes("presente"),
  }))

  return (
    <section className="py-32 bg-surface-container-lowest" id="trajectory" ref={ref}>
      <div className="max-w-3xl mx-auto px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-headline text-4xl font-black text-on-surface mb-20 text-center"
        >
          {t.trajectory.title}
        </motion.h2>

        <div className="space-y-16">
          {timeline.map((item, index) => (
            <motion.div
              key={item.period}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * index }}
              className="relative pl-12 border-l border-outline-variant/30"
            >
              {/* Timeline Dot */}
              <div
                className={`absolute top-0 -left-1.5 w-3 h-3 rounded-full ${
                  item.active
                    ? "bg-primary-container shadow-[0_0_15px_rgba(0,102,255,0.8)]"
                    : "bg-outline-variant/50"
                }`}
              />

              <p
                className={`text-xs font-bold uppercase mb-2 tracking-widest ${
                  item.active ? "text-primary-container" : "text-on-surface-variant"
                }`}
              >
                {item.period}
              </p>

              <h4 className="font-headline text-2xl font-bold text-on-surface mb-2">
                {item.title}
              </h4>

              <p className="text-on-surface-variant font-light leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
