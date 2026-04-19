"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { TrendingUp, Sparkles, Database, ExternalLink, ArrowRight } from "lucide-react"
import { useLocale } from "@/i18n/locale-context"

const colorClasses = {
  primary: {
    iconBg: "bg-surface-container-high group-hover:bg-primary-container",
    iconColor: "text-primary-container",
    tagBg: "bg-primary-container/10",
    tagText: "text-primary-container",
    hoverBorder: "hover:border-primary-container/40",
  },
  secondary: {
    iconBg: "bg-surface-container-high group-hover:bg-secondary-container",
    iconColor: "text-secondary-container",
    tagBg: "bg-secondary-container/10",
    tagText: "text-secondary-container",
    hoverBorder: "hover:border-secondary-container/40",
  },
  tertiary: {
    iconBg: "bg-surface-container-high group-hover:bg-tertiary",
    iconColor: "text-tertiary",
    tagBg: "bg-tertiary/10",
    tagText: "text-tertiary",
    hoverBorder: "hover:border-tertiary/40",
  },
}

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { t } = useLocale()

  const projects = [
    {
      icon: TrendingUp,
      title: t.projects.items.predictive.title,
      description: t.projects.items.predictive.description,
      tags: ["PyTorch", "FastAPI"],
      color: "primary" as const,
      link: "#",
    },
    {
      icon: Sparkles,
      title: t.projects.items.generative.title,
      description: t.projects.items.generative.description,
      tags: ["React", "WebGPU"],
      color: "secondary" as const,
      link: "#",
      offset: true,
    },
    {
      icon: Database,
      title: t.projects.items.vector.title,
      description: t.projects.items.vector.description,
      tags: ["Rust", "K8s"],
      color: "tertiary" as const,
      link: "#",
    },
  ]

  return (
    <section className="py-32" id="projects" ref={ref}>
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <p className="text-primary-container uppercase tracking-[0.4em] text-xs font-bold mb-4">
              {t.projects.badge}
            </p>
            <h2 className="font-headline text-5xl md:text-6xl font-black text-on-surface">
              {t.projects.title}
            </h2>
          </motion.div>

          <motion.a
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            href="#"
            className="text-secondary-container font-bold flex items-center gap-2 group"
          >
            {t.projects.browseArchive}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const colors = colorClasses[project.color]
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * (index + 1) }}
                className={`glass-card p-8 rounded-xl border border-outline-variant/10 ${colors.hoverBorder} transition-all group flex flex-col justify-between h-[500px] ${project.offset ? "lg:mt-12" : ""}`}
              >
                <div>
                  <div
                    className={`w-16 h-16 rounded-lg ${colors.iconBg} flex items-center justify-center mb-10 transition-colors`}
                  >
                    <project.icon className={`w-8 h-8 ${colors.iconColor} group-hover:text-white transition-colors`} />
                  </div>

                  <h3 className="font-headline text-2xl font-bold text-on-surface mb-4">
                    {project.title}
                  </h3>

                  <p className="text-on-surface-variant font-light mb-6">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-3 py-1 ${colors.tagBg} ${colors.tagText} text-[10px] font-bold uppercase tracking-widest rounded-full`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    className="text-on-surface text-sm font-bold flex items-center gap-2 uppercase tracking-widest group/link"
                  >
                    {t.projects.explore}
                    <ExternalLink className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
