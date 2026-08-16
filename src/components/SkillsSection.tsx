import { motion } from "framer-motion";
import { usePortfolio } from "../hooks/usePortfolio";

export default function SkillsSection() {
  const { skills } = usePortfolio();

  return (
    <section id="skills" className="relative px-6 py-24 md:px-10">
      {/* ambient background glow so the cards have something to sit on */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.12] blur-[140px]"
        style={{ background: "linear-gradient(120deg, #a855f7, #ec4899, #f97316)" }}
      />

      <div className="relative mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="accent-gradient-text mb-12 text-3xl font-semibold md:text-4xl"
        >
          Skills
        </motion.h2>

        <div className="card-perspective grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.categories.map((category, i) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, rotateX: -70, y: 24 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.75,
                delay: i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              style={{ transformStyle: "preserve-3d", transformOrigin: "top center" }}
              className="glass-card group relative overflow-hidden rounded-2xl p-6 transition-shadow duration-500 hover:border-[#a855f7]/40 hover:shadow-[0_0_36px_rgba(168,85,247,0.18)]"
            >
              <span className="pointer-events-none absolute -right-2 -top-2 select-none font-mono text-6xl font-bold text-white/[0.04] transition-colors duration-500 group-hover:text-[#a855f7]/10">
                {String(i + 1).padStart(2, "0")}
              </span>

              <h3 className="relative mb-4 text-xs font-semibold tracking-[0.15em] text-[var(--color-muted)]">
                {category.name.toUpperCase()}
              </h3>
              <div className="relative flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[var(--color-border)] bg-white/[0.03] px-3 py-1 text-xs text-[#e4e4e4] transition-colors duration-300 group-hover:border-white/20"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
