"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, Globe } from "lucide-react";
import { useTheme } from "next-themes";
import { useLocale } from "@/i18n/locale-context";
import { locales, localeNames, type Locale } from "@/i18n/config";
import { profile } from "@/content/profile";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const { locale, setLocale, t } = useLocale();
  const profileData = profile[locale];

  const navLinks = [
    { href: "#about", label: t.nav.about },
    { href: "#projects", label: t.nav.projects },
    { href: "#tech", label: t.nav.techStack },
    { href: "#trajectory", label: t.nav.trajectory },
  ];

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const cycleLocale = () => {
    const currentIndex = locales.indexOf(locale);
    const nextIndex = (currentIndex + 1) % locales.length;
    setLocale(locales[nextIndex] as Locale);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-surface/80 backdrop-blur-xl shadow-lg shadow-surface/10" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center h-20">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="text-2xl font-black tracking-tighter text-on-surface font-headline"
        >
          {profileData.name}
        </a>

        <div className="hidden md:flex items-center gap-8 font-headline tracking-tight">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                const id = link.href.replace("#", "");
                document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-on-surface-variant font-medium hover:text-on-surface transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {/* Language Toggle */}
          <button
            onClick={cycleLocale}
            className="p-2 rounded-lg cursor-pointer text-on-surface-variant hover:text-on-surface transition-colors flex items-center gap-1.5"
            aria-label="Change language"
          >
            <Globe className="w-4 h-4" />
            <span className="text-xs font-bold">{localeNames[locale]}</span>
          </button>

          {/* Theme Toggle */}
          {mounted && (
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg cursor-pointer text-on-surface-variant hover:text-on-surface transition-colors"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={theme}
                  initial={{ rotate: -90, opacity: 0, scale: 0.8 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </motion.div>
              </AnimatePresence>
            </button>
          )}

          <button
            onClick={() => {
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-primary-container cursor-pointer text-white px-6 py-2 rounded font-bold hover:opacity-90 active:scale-95 transition-all"
          >
            {t.nav.hireMe}
          </button>
        </div>

        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden text-on-surface p-2">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-surface-container-low/95 backdrop-blur-xl border-t border-outline-variant/20 overflow-hidden"
          >
            <div className="px-8 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-on-surface-variant font-medium hover:text-on-surface transition-colors py-2"
                >
                  {link.label}
                </a>
              ))}

              <div className="flex items-center gap-4 py-4 border-t border-outline-variant/20">
                <button
                  onClick={cycleLocale}
                  className="flex items-center gap-2 text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  <Globe className="w-5 h-5" />
                  <span className="font-bold">{localeNames[locale]}</span>
                </button>

                {mounted && (
                  <button
                    onClick={toggleTheme}
                    className="flex items-center gap-2 text-on-surface-variant hover:text-on-surface transition-colors"
                  >
                    {theme === "dark" ? (
                      <>
                        <Sun className="w-5 h-5" />
                        <span>{t.theme.light}</span>
                      </>
                    ) : (
                      <>
                        <Moon className="w-5 h-5" />
                        <span>{t.theme.dark}</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              <button
                onClick={() => {
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-primary-container text-white px-6 py-2 rounded font-bold hover:opacity-90 active:scale-95 transition-all"
              >
                {t.nav.hireMe}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
