import { motion } from "framer-motion";
import { usePortfolio } from "../hooks/usePortfolio";
import ProjectCard from "./ProjectCard";

export default function ProjectsSection() {
  const { projects } = usePortfolio();

  const sorted = [...projects].sort((a, b) => Number(b.highlight) - Number(a.highlight));

  return (
    <section id="projects" className="px-6 py-24 md:px-10">
      <div className="mx-auto max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="accent-gradient-text mb-4 text-3xl font-semibold md:text-4xl"
        >
          Projects
        </motion.h2>
        <p className="mb-12 max-w-xl text-[var(--color-muted)]">
          A few systems I've built end to end. More are on the way.
        </p>

        <div className="flex flex-col">
          {sorted.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
