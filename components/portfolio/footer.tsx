"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, MessageCircle } from "lucide-react";
import { useLocale } from "@/i18n/locale-context";
import { profile } from "@/content/profile";
import { locales, localeNames, type Locale } from "@/i18n/config";

const socialLinks = [
  // { name: "Twitter", href: "#", icon: Twitter },
  { name: "GitHub", href: "https://github.com/cocorivero", icon: Github },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/andy-rivero-martin/", icon: Linkedin },
  { name: "WhatsApp", href: "https://wa.me/54748315", icon: MessageCircle },
];

export function Footer() {
  const { locale, t } = useLocale();
  const profileData = profile[locale];
  const year = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-surface-container-lowest w-full py-12 px-8"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-lg font-bold text-on-surface font-headline">{profileData.name}</div>

        <div className="text-on-surface-variant font-body text-sm tracking-wide">
          {t.footer.copyright.replace("{year}", year.toString())}
        </div>

        <div className="flex gap-6">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              className="text-outline hover:text-primary-container transition-colors"
              aria-label={link.name}
            >
              <link.icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </div>
    </motion.footer>
  );
}
