import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Plus, ArrowUpRight } from "lucide-react";
import { usePortfolio } from "../hooks/usePortfolio";

/**
 * Hero / banner section, rebuilt from Shan reference theme's "banner-three":
 *  - a giant background word behind everything (theme: "developer")
 *  - a portrait cutout overlapping that giant word, bottom-aligned
 *    (theme: banner-three-man)
 *  - a three-part row beneath: a bordered "about me" card on the left with
 *    a bullet list (theme: banner-three-left), a big center statement with
 *    a stroke-outline heading + CTA button (theme: banner-three-center),
 *    and a stat-card cluster on the right with count-up numbers
 *    (theme: banner-three-right)
 *  - a small pulsing dot marker, standing in for the theme's
 *    banner-three-carcel-shape ping animation
 *
 * All content is Yashika's real profile/skills/experience data — nothing
 * fabricated — recolored to this site's dark / accent-gradient palette
 * instead of the reference's light (#f5f5f5 card) scheme. The CTA reuses
 * the same cursor-anchored ink-fill hover as the Work section's circle CTA
 * so the two hero-adjacent buttons feel like one design system.
 */

function CountUp({ end, suffix = "", duration = 1.6 }: { end: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf: number;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / (duration * 1000), 1);
      // ease-out cubic, matching purecounter's easeOutQuad-ish feel
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * end));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, end, duration]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

function InkButton({ href, label }: { href: string; label: string }) {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const [hovered, setHovered] = useState(false);
  const [dot, setDot] = useState({ x: 0, y: 0 });

  const updatePointer = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const bounds = btnRef.current?.getBoundingClientRect();
    if (!bounds) return;
    setDot({ x: e.clientX - bounds.left, y: e.clientY - bounds.top });
  };

  return (
    <a
      ref={btnRef}
      href={href}
      onMouseEnter={(e) => {
        setHovered(true);
        updatePointer(e);
      }}
      onMouseMove={updatePointer}
      onMouseLeave={() => setHovered(false)}
      className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-8 py-4 text-sm font-bold tracking-[0.05em] text-[#f4f1ea] uppercase"
      style={{ border: "1px solid var(--color-border)" }}
    >
      <span
        className="pointer-events-none absolute rounded-full bg-[linear-gradient(90deg,#a855f7_0%,#ec4899_50%,#f97316_100%)] transition-[width,height] duration-500 ease-out"
        style={{
          left: dot.x,
          top: dot.y,
          width: hovered ? 360 : 0,
          height: hovered ? 360 : 0,
          transform: "translate(-50%, -50%)",
        }}
      />
      <motion.span
        className="relative z-[1] flex items-center gap-2"
        animate={{ color: hovered ? "#000000" : "#f4f1ea" }}
        transition={{ duration: 0.3 }}
      >
        {label}
        <ArrowUpRight size={16} />
      </motion.span>
    </a>
  );
}

/**
 * Intro morph chain: "SOFTWARE" morphs into "DEVELOPER", then "DEVELOPER"
 * morphs into Yashika's name — which then stays on screen permanently.
 * Uses the exact same per-tick timing as the reference site's
 * LEESHARK -> PORTFOLIO scramble (50ms interval, iterations += 1/3 per
 * tick), just chained across two stages instead of one. The avatar cutout
 * slides up once the whole chain finishes. Colored with the exact same
 * white-to-gray gradient as the reference site's giant title
 * (text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300
 * to-gray-800).
 */
function useIntroMorphChain(words: string[]) {
  const [text, setText] = useState(words[0] ?? "");
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    let cancelled = false;
    const timers: number[] = [];

    const morph = (start: string, target: string, onDone: () => void) => {
      let iterations = 0;
      const intervalId = window.setInterval(() => {
        if (cancelled) return;
        setText(
          target
            .split("")
            .map((letter, index) => {
              if (index < Math.floor(iterations)) return letter; // target letter
              if (index < start.length) return start[index]; // original letter
              return "";
            })
            .join("")
        );

        if (iterations >= target.length) {
          window.clearInterval(intervalId);
          onDone();
          return;
        }
        iterations += 1 / 3; // matches reference scramble's swap speed
      }, 50); // matches reference scramble's 50ms step
      timers.push(intervalId);
    };

    const runStage = (i: number) => {
      if (cancelled) return;
      if (i >= words.length - 1) {
        document.body.style.overflow = "auto";
        setIntroDone(true);
        return;
      }
      morph(words[i], words[i + 1], () => {
        // slight delay after each stage finishes, matching the reference's "+=0.2"
        const holdTimer = window.setTimeout(() => runStage(i + 1), 200);
        timers.push(holdTimer);
      });
    };

    // ~1s lead-in before the first morph starts, matching the reference site
    const leadTimer = window.setTimeout(() => runStage(0), 1000);
    timers.push(leadTimer);

    return () => {
      cancelled = true;
      document.body.style.overflow = "auto";
      timers.forEach((t) => {
        window.clearInterval(t);
        window.clearTimeout(t);
      });
    };
    // words is a fixed tuple for this hero — intentionally not re-run per render
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { text, introDone };
}

/** Subtle cursor-follow parallax offset for the avatar — gives it a bit of
 *  "bounce" as the pointer moves, instead of sitting dead-still. */
function useCursorParallax(strength = 22) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 14, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 14, mass: 0.4 });
  const x = useTransform(springX, (v) => v * strength);
  const y = useTransform(springY, (v) => v * strength * 0.7);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  return { x, y };
}

export default function BannerSection() {
  const { profile, skills, projects } = usePortfolio();

  const specialties = skills.categories.slice(0, 5).map((c) => c.name);
  const totalConcurrentUsers = 500; // from experience highlights — real, shipped number
  const systemsShipped = projects.length;

  const heroWords = ["SOFTWARE", "DEVELOPER", profile.shortName.toUpperCase()];
  const { text: heroText, introDone } = useIntroMorphChain(heroWords);
  const avatarParallax = useCursorParallax();

  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-20 md:pt-32 md:pb-24">
      {/* Stacking area for the giant morphing title + overlapping portrait,
          sized explicitly so both can be absolutely positioned within it
          without pushing the row below down (mirrors the reference theme's
          position-absolute giant title + man cutout). */}
      <div className="relative h-[30vh] min-h-[210px] md:h-[36vh] md:min-h-[290px]">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 text-center leading-[0.85] font-black tracking-tight whitespace-nowrap uppercase select-none bg-gradient-to-b from-white via-gray-300 to-gray-800 bg-clip-text text-transparent drop-shadow-2xl"
          style={{ fontSize: "clamp(2.4rem, 11vw, 13rem)" }}
        >
          {heroText}
        </span>

        <motion.div
          initial={{ opacity: 0, y: 260 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 260 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-0 left-1/2 z-[1] h-[85%] w-auto -translate-x-1/2"
        >
          <motion.img
            style={{ x: avatarParallax.x, y: avatarParallax.y }}
            src={profile.avatarSvg}
            alt={profile.name}
            className="h-full w-auto drop-shadow-[0_30px_80px_rgba(168,85,247,0.3)]"
          />
        </motion.div>
      </div>

      <div className="relative z-[1] mx-auto mt-8 flex max-w-[1500px] flex-col items-center gap-8 px-6 md:mt-4 md:flex-row md:items-end md:justify-between md:gap-6 md:px-10">
        {/* Left card — about + specialties list */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="hidden w-full max-w-[280px] shrink-0 rounded-2xl p-6 lg:block"
          style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}
        >
          <h2 className="mb-4 text-lg leading-snug font-semibold text-[#f4f1ea]">
            Hi, I'm {profile.shortName} — {profile.role}.
          </h2>
          <ul className="flex flex-col gap-2.5">
            {specialties.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm font-medium text-[#dadada]">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(90deg,#a855f7_0%,#ec4899_50%,#f97316_100%)] text-black">
                  <Plus size={12} strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Center — tagline + CTA, echoing banner-three-center */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="max-w-xl text-center"
        >
          <h3
            className="mx-auto mb-5 text-2xl leading-tight font-bold text-transparent md:text-4xl"
            style={{ WebkitTextStroke: "1.3px #f4f1ea" }}
          >
            {profile.tagline}
          </h3>
          <div className="flex items-center justify-center gap-4">
            <InkButton href="#projects" label="View Projects" />
            {/* pulsing marker, echoing banner-three-carcel-shape */}
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ec4899] opacity-60" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-[linear-gradient(90deg,#a855f7_0%,#f97316_100%)]" />
            </span>
          </div>
        </motion.div>

        {/* Right — stat cards, echoing banner-three-right */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden w-full max-w-[280px] shrink-0 flex-col gap-3 lg:flex"
        >
          <div
            className="rounded-2xl p-4"
            style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}
          >
            <h4 className="accent-gradient-text mb-1 text-3xl leading-none font-bold">
              <CountUp end={systemsShipped} />
            </h4>
            <p className="text-xs font-medium text-[var(--color-muted)]">Production Systems Shipped</p>
          </div>

          <div className="-ml-4 rounded-2xl bg-[linear-gradient(120deg,#a855f7_0%,#ec4899_50%,#f97316_100%)] p-4">
            <h4 className="mb-1 text-3xl leading-none font-bold text-black">
              <CountUp end={totalConcurrentUsers} suffix="+" />
            </h4>
            <p className="text-xs font-medium text-black/70">Concurrent Users Handled, Zero Downtime</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}