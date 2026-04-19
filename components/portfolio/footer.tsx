"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Twitter, MessageCircle } from "lucide-react"
import { useLocale } from "@/i18n/locale-context"

const socialLinks = [
  { name: "Twitter", href: "#", icon: Twitter },
  { name: "GitHub", href: "#", icon: Github },
  { name: "LinkedIn", href: "#", icon: Linkedin },
  { name: "WhatsApp", href: "https://wa.me/your-number", icon: MessageCircle },
]

export function Footer() {
  const { t } = useLocale()

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-surface-container-lowest w-full py-12 px-8"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-lg font-bold text-on-surface font-headline">
          CURATOR
        </div>

        <div className="text-on-surface-variant font-body text-sm tracking-wide">
          {t.footer.copyright}
        </div>

        <div className="flex gap-6">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-outline hover:text-primary-container transition-colors"
              aria-label={link.name}
            >
              <link.icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </div>
    </motion.footer>
  )
}
