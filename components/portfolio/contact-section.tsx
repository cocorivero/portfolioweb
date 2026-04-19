"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Send } from "lucide-react"
import { useLocale } from "@/i18n/locale-context"

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const { t } = useLocale()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Contact form submitted:", formData)
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <section className="py-32 relative" id="contact" ref={ref}>
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-primary-container/5 blur-[150px]" />

      <div className="max-w-3xl mx-auto px-8 text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-headline text-5xl font-black text-on-surface mb-6"
        >
          {t.contact.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-on-surface-variant text-lg font-light mb-12"
        >
          {t.contact.description}
        </motion.p>

        <motion.form
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="glass-card p-10 rounded-xl border border-outline-variant/20 text-left space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-outline uppercase tracking-widest">
                {t.contact.nameLabel}
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder={t.contact.namePlaceholder}
                className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:ring-0 focus:border-primary-container transition-colors text-on-surface py-2 placeholder:text-outline/50"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-outline uppercase tracking-widest">
                {t.contact.emailLabel}
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder={t.contact.emailPlaceholder}
                className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:ring-0 focus:border-primary-container transition-colors text-on-surface py-2 placeholder:text-outline/50"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-outline uppercase tracking-widest">
              {t.contact.messageLabel}
            </label>
            <textarea
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              placeholder={t.contact.messagePlaceholder}
              rows={4}
              className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:ring-0 focus:border-primary-container transition-colors text-on-surface py-2 resize-none placeholder:text-outline/50"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-primary-container text-white font-bold rounded hover:opacity-90 transition-all flex items-center justify-center gap-2"
          >
            {t.contact.button}
            <Send className="w-5 h-5" />
          </button>
        </motion.form>
      </div>
    </section>
  )
}
