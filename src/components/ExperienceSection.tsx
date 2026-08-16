import { motion } from "framer-motion";
import { usePortfolio } from "../hooks/usePortfolio";

export default function ExperienceSection() {
  const { experience } = usePortfolio();

  return (
    <section id="experience" className="px-6 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="accent-gradient-text mb-12 text-3xl font-semibold md:text-4xl"
        >
          Experience
        </motion.h2>

        <div className="divide-y divide-[var(--color-border)] border-t border-[var(--color-border)]">
          {experience.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="grid gap-4 py-10 md:grid-cols-[80px_1fr_auto] md:gap-8"
            >
              <span className="font-mono text-sm text-[var(--color-muted)]">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div>
                <h3 className="text-xl font-medium text-[#f4f1ea] md:text-2xl">
                  {exp.role} · {exp.company}
                </h3>
                <p className="mt-1 text-sm text-[var(--color-muted)]">{exp.location}</p>
                <p className="mt-4 max-w-2xl text-[#d8d8d8]">{exp.summary}</p>
                <ul className="mt-4 flex max-w-2xl flex-col gap-2">
                  {exp.highlights.slice(0, 3).map((h) => (
                    <li key={h} className="flex gap-3 text-sm text-[#b8b8b8]">
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-[#a855f7]" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <span className="h-fit rounded-full border border-[var(--color-border)] px-3 py-1 font-mono text-xs text-[var(--color-muted)] md:justify-self-end">
                {exp.period}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
