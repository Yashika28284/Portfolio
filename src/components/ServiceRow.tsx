import { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { ArrowUpRight, type LucideIcon } from "lucide-react";

interface ServiceRowProps {
  index: number;
  title: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
  alignEnd: boolean;
}

const rowVariants: Variants = {
  hidden: (alignEnd: boolean) => ({ opacity: 0, x: alignEnd ? 40 : -40 }),
  visible: { opacity: 1, x: 0 },
};

/**
 * Hover state is driven by React (onHoverStart/onHoverEnd) rather than
 * Tailwind's `group-hover:` utility. Tailwind v4 compiles `group-hover` using
 * `:is(:where(.group):hover *)`, and `:where()` always contributes zero
 * specificity — so a plain `text-[#hex]` utility on the same element ties
 * with it on specificity and wins on source order, silently no-oping the
 * hover color. Explicit state sidesteps that entirely and is easy to verify.
 */
export default function ServiceRow({
  index,
  title,
  description,
  tags,
  icon: Icon,
  alignEnd,
}: ServiceRowProps) {
  const [hovered, setHovered] = useState(false);
  const accent = "#a855f7";
  const base = "#f4f1ea";

  return (
    <motion.div
      custom={alignEnd}
      variants={rowVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
      className={alignEnd ? "md:ml-auto md:w-[92%]" : "md:w-[92%]"}
    >
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative overflow-hidden rounded-[40px] border-2 px-6 py-8 transition-colors duration-500 sm:rounded-[100px] sm:px-10 sm:py-8"
        style={{ borderColor: hovered ? `${accent}80` : "rgba(255,255,255,0.1)" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-8">
          <div className="flex flex-1 flex-wrap items-center gap-6 sm:flex-nowrap sm:gap-10">
            <span
              className="flex flex-shrink-0 items-center gap-2 font-mono text-lg transition-colors duration-300"
              style={{ color: hovered ? accent : base }}
            >
              {String(index + 1).padStart(2, "0")}
              <ArrowUpRight
                size={20}
                className="transition-transform duration-300"
                style={{ transform: hovered ? "translate(4px, -4px)" : "translate(0, 0)" }}
              />
            </span>

            <div className="min-w-0">
              <h3
                className="text-2xl font-semibold transition-colors duration-300 sm:text-3xl md:text-4xl"
                style={{ color: hovered ? accent : base }}
              >
                {title}
              </h3>
              <p className="mt-3 max-w-lg text-sm text-[#a8a8a8] sm:text-base">{description}</p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium uppercase tracking-wide transition-colors duration-300"
                    style={{ color: hovered ? base : "var(--color-muted)" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* gradient icon blob replaces the reference's stock thumbnail photo */}
          <div
            className="flex h-[110px] w-[160px] flex-shrink-0 items-center justify-center rounded-full opacity-90 transition-transform duration-500 sm:h-[130px] sm:w-[200px]"
            style={{
              background: "linear-gradient(135deg, #a855f7, #ec4899, #f97316)",
              transform: hovered ? "scale(1.06)" : "scale(1)",
            }}
          >
            <Icon size={40} strokeWidth={1.5} className="text-black/80" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
