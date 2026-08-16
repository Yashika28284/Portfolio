import { motion } from "framer-motion";
import { usePortfolio } from "../hooks/usePortfolio";
import ScrollRevealText from "./ScrollRevealText";

export default function AboutSection() {
  const { profile } = usePortfolio();

  // Bio is written as a couple of natural paragraphs so each one can
  // scroll-reveal independently, same word-by-word brighten animation as
  // the "What I Do" section — applied here to every paragraph, but not
  // touched in the Skills section.
  const paragraphs = profile.bio
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section id="about" className="px-6 py-28 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_2fr]">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="accent-gradient-text text-3xl font-semibold md:text-4xl"
        >
          About
        </motion.h2>

        <div className="flex max-w-2xl flex-col gap-6">
          {paragraphs.map((paragraph, i) => (
            <ScrollRevealText
              key={i}
              text={paragraph}
              className="about-copy text-lg leading-relaxed text-[#d8d8d8] md:text-xl"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
