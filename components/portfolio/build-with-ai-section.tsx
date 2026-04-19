"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { useLocale } from "@/i18n/locale-context"

export function BuildWithAISection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [email, setEmail] = useState("")
  const { t } = useLocale()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Newsletter signup:", email)
    setEmail("")
  }

  return (
    <section className="py-32 px-8" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto glass-card rounded-2xl border border-outline-variant/20 p-12 overflow-hidden relative"
      >
        {/* Background Glow */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-container/5 blur-[120px] -z-10" />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-xl">
            <span className="text-primary-container font-bold uppercase tracking-widest text-xs mb-4 block">
              {t.buildWithAI.badge}
            </span>

            <h2 className="font-headline text-4xl md:text-5xl font-black text-on-surface mb-6">
              {t.buildWithAI.title}
            </h2>

            <p className="text-on-surface-variant text-lg font-light leading-relaxed mb-10">
              {t.buildWithAI.description}
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.buildWithAI.placeholder}
                className="bg-surface-container-high/50 border-0 border-b border-outline-variant/30 focus:ring-0 focus:border-primary-container text-on-surface px-6 py-4 flex-grow rounded transition-colors placeholder:text-outline"
                required
              />
              <button
                type="submit"
                className="px-8 py-4 bg-primary-container text-white font-bold rounded hover:opacity-90 transition-all whitespace-nowrap"
              >
                {t.buildWithAI.button}
              </button>
            </form>
          </div>

          {/* AI Sphere Visual */}
          <div className="hidden md:block w-80 h-80 relative">
            <div className="absolute inset-0 bg-primary-container/20 blur-[80px] rounded-full animate-pulse" />
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEJrjxMTY9q_RKzwTAu0Wo4TtnSizpoIVyUIp5Ie1ULhlSL-glv8LyisCi1yaVAlcS9xXp7YwK6RczP1lWBeNw_8kbHE8K8REJKIFOqzu3MnDK2THVN8xFxufoMlQqga3t7eNd0XzGx_ElDv-NwyUMMP1YJg6KiolKrkrDXTxg0O8zAxopm3veAyb0Gt1zvOKxjuqNDn8EO85aJepd_hFIFfqF5D1FzOA4Zsots7M1boWWj_WOhHdH305SI0foq3H5epjUHYo7z54"
              alt="3D abstract AI sphere"
              className="w-full h-full object-contain relative z-10 opacity-80"
            />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
