"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Layers, Brain, Cloud } from "lucide-react"
import { useLocale } from "@/i18n/locale-context"

export function TechStackSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { t } = useLocale()

  const techStack = {
    frontend: {
      icon: Layers,
      title: t.techStack.frontend,
      color: "text-primary-container",
      items: [t.techStack.items.react, t.techStack.items.tailwind, t.techStack.items.framer],
      hoverColor: "hover:bg-primary-container/5",
    },
    aiTools: {
      icon: Brain,
      title: t.techStack.aiTools,
      color: "text-secondary-container",
      items: [t.techStack.items.stitch, t.techStack.items.antigravity, t.techStack.items.claude],
      hoverColor: "hover:bg-secondary-container/5",
    },
    deployment: {
      icon: Cloud,
      title: t.techStack.deployment,
      color: "text-tertiary",
      items: [t.techStack.items.vercel, t.techStack.items.supabase, t.techStack.items.github],
      hoverColor: "hover:bg-tertiary/5",
    },
  }

  return (
    <section className="py-32 bg-surface-container-low" id="tech" ref={ref}>
      <div className="max-w-7xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="font-headline text-4xl font-bold text-on-surface mb-4">
            {t.techStack.title}
          </h2>
          <p className="text-on-surface-variant uppercase tracking-widest text-xs">
            {t.techStack.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {Object.entries(techStack).map(([key, category], categoryIndex) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * categoryIndex }}
              className="space-y-6"
            >
              <h4
                className={`font-headline text-xl font-bold ${category.color} flex items-center gap-2`}
              >
                <category.icon className="w-5 h-5" />
                {category.title}
              </h4>

              <div className="space-y-4">
                {category.items.map((item, itemIndex) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{
                      duration: 0.4,
                      delay: 0.1 * categoryIndex + 0.05 * itemIndex,
                    }}
                    className={`p-4 glass-card border border-outline-variant/10 rounded font-bold text-on-surface ${category.hoverColor} transition-colors cursor-default`}
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
