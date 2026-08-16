import { motion } from "framer-motion";
import { usePortfolio } from "../hooks/usePortfolio";

export default function EducationSection() {
  const { education } = usePortfolio();

  if (education.length === 0) return null;

  return (
    <section id="education" className="px-6 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="accent-gradient-text mb-12 text-3xl font-semibold md:text-4xl"
        >
          Education
        </motion.h2>

        <div className="grid gap-6 md:grid-cols-2">
          {education.map((edu, i) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-7"
            >
              <div className="mb-2 flex items-start justify-between gap-4">
                <h3 className="text-lg font-medium text-[#f4f1ea]">{edu.institution}</h3>
                <span className="flex-shrink-0 rounded-full border border-[var(--color-border)] px-3 py-1 font-mono text-xs text-[var(--color-muted)]">
                  {edu.period}
                </span>
              </div>
              <p className="text-[#c8c8c8]">{edu.degree}</p>
              <p className="mt-1 text-sm text-[var(--color-muted)]">{edu.location}</p>
              <p className="mt-3 text-sm text-[#a8a8a8]">{edu.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
