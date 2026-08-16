import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { usePortfolio } from "../hooks/usePortfolio";
import type { Project } from "../types/portfolio";
import { ProjectCard } from "./ui/project-card";

/**
 * Work / Selected Projects section.
 *
 * - WORKS stays pinned in the center of the screen while projects scroll.
 * - Projects alternate left/right in a narrower column.
 * - Cards are slightly smaller.
 * - Project entrance animations remain unchanged.
 */

function placeholderImage(project: Project) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#a855f7"/>
          <stop offset="50%" stop-color="#ec4899"/>
          <stop offset="100%" stop-color="#f97316"/>
        </linearGradient>
      </defs>

      <rect width="800" height="450" fill="#131313"/>
      <rect width="800" height="450" fill="url(#g)" opacity="0.14"/>

      <text
        x="50%"
        y="47%"
        text-anchor="middle"
        font-family="Poppins, sans-serif"
        font-size="16"
        letter-spacing="4"
        fill="#9a9a9a"
      >
        ${project.year}
      </text>

      <text
        x="50%"
        y="58%"
        text-anchor="middle"
        font-family="Poppins, sans-serif"
        font-weight="600"
        font-size="40"
        fill="#f4f1ea"
      >
        ${project.title}
      </text>
    </svg>
  `.trim();

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function WorkCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const hasLink = project.link && project.link.trim().length > 0;
  const hasDemo = project.demo && project.demo.trim().length > 0;

  const primaryHref = hasDemo ? project.demo! : project.link;

  const isEven = index % 2 === 1;

  const imgSrc =
    project.image && project.image.trim().length > 0
      ? project.image
      : placeholderImage(project);

  return (
    <div
      className={`w-full sm:max-w-[400px] md:max-w-[440px] lg:max-w-[480px] xl:max-w-[520px] ${
        isEven ? "ml-auto" : "mr-auto"
      }`}
    >
      <ProjectCard
        imgSrc={imgSrc}
        title={project.title}
        description={project.subtitle}
        link={hasLink || hasDemo ? primaryHref : "#"}
        linkText={hasDemo ? "Live demo" : "View on GitHub"}
        className="shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)]"
      />
    </div>
  );
}

function ExploreCta({ href }: { href: string }) {
  const btnRef = useRef<HTMLAnchorElement>(null);

  const [hovered, setHovered] = useState(false);
  const [dot, setDot] = useState({
    x: 0,
    y: 0,
  });

  // Magnetic pull
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const magX = useSpring(rawX, {
    stiffness: 150,
    damping: 15,
  });

  const magY = useSpring(rawY, {
    stiffness: 150,
    damping: 15,
  });

  const updatePointer = (
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    const bounds = btnRef.current?.getBoundingClientRect();

    if (!bounds) return;

    const relX = e.clientX - bounds.left;
    const relY = e.clientY - bounds.top;

    setDot({
      x: relX,
      y: relY,
    });

    rawX.set(
      ((relX - bounds.width / 2) / bounds.width) * 24
    );

    rawY.set(
      ((relY - bounds.height / 2) / bounds.height) * 24
    );
  };

  return (
    <a
      ref={btnRef}
      href={href}
      target="_blank"
      rel="noreferrer"
      onMouseEnter={(e) => {
        setHovered(true);
        updatePointer(e);
      }}
      onMouseMove={updatePointer}
      onMouseLeave={() => {
        setHovered(false);
        rawX.set(0);
        rawY.set(0);
      }}
      className="relative flex h-40 w-40 shrink-0 items-center justify-center overflow-hidden rounded-full text-center md:h-44 md:w-44"
      style={{
        border: "1px solid var(--color-border)",
      }}
    >
      {/* Gradient hover fill */}
      <span
        className="pointer-events-none absolute rounded-full bg-[linear-gradient(90deg,#a855f7_0%,#ec4899_50%,#f97316_100%)] transition-[width,height] duration-500 ease-out"
        style={{
          left: dot.x,
          top: dot.y,
          width: hovered ? 420 : 0,
          height: hovered ? 420 : 0,
          transform: "translate(-50%, -50%)",
        }}
      />

      <motion.span
        style={{
          x: magX,
          y: magY,
        }}
        className="relative z-[1] flex flex-col items-center gap-1 text-sm font-semibold text-[#f4f1ea] transition-colors duration-300"
        animate={{
          color: hovered ? "#000000" : "#f4f1ea",
        }}
        transition={{
          duration: 0.3,
        }}
      >
        Discover
        <br />
        more work
        <ArrowUpRight
          size={16}
          className="mt-1"
        />
      </motion.span>
    </a>
  );
}

export default function WorkSection() {
  const { projects, profile } = usePortfolio();

  const sorted = [...projects].sort(
    (a, b) =>
      Number(b.highlight) - Number(a.highlight)
  );

  return (
    <section
      id="projects"
      className="relative py-24 md:py-32"
    >
      <div className="relative mx-auto max-w-[1800px] px-6 md:px-10">

        {/* 
          WORKS WATERMARK

          It stays in the vertical center of the viewport
          while the project cards scroll behind/in front of it.
        */}
        <div className="pointer-events-none absolute inset-0 z-0 hidden md:block">
          <span
            aria-hidden
            className="sticky top-[50vh] block -translate-y-1/2 text-center leading-[0.8] font-black tracking-tight whitespace-nowrap uppercase select-none bg-gradient-to-b from-white via-gray-300 to-gray-800 bg-clip-text text-transparent drop-shadow-2xl"
            style={{
              fontSize: "clamp(3.5rem, 12vw, 12rem)",
            }}
          >
            WORKS
          </span>
        </div>

        {/* Main content */}
        <div className="relative z-[1]">

          <motion.h2
            initial={{
              opacity: 0,
              y: 16,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              margin: "-100px",
            }}
            transition={{
              duration: 0.6,
            }}
            className="accent-gradient-text mb-4 text-3xl font-semibold md:text-4xl"
          >
            Selected Work
          </motion.h2>

          <p className="mb-16 max-w-xl text-[var(--color-muted)]">
            A few systems I've built end to end. More are on the way.
          </p>

          {/* Project cards */}
          <div className="mx-auto flex max-w-[1100px] flex-col gap-y-14 md:gap-y-20">
            {sorted.map((project, i) => (
              <WorkCard
                key={project.id}
                project={project}
                index={i}
              />
            ))}
          </div>

          {/* GitHub CTA */}
          {profile.social.github && (
            <motion.div
              initial={{
                opacity: 0,
                y: 24,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                margin: "-60px",
              }}
              transition={{
                duration: 0.6,
                delay: 0.1,
              }}
              className="mt-20 flex justify-center md:mt-28 md:justify-start"
            >
              <ExploreCta
                href={profile.social.github}
              />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}