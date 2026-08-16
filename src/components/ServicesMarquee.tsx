interface ServicesMarqueeProps {
  label: string;
}

/**
 * Ported from the reference template's `.marquee-three-title` banner: a huge
 * looping line of the section label, alternating solid-fill and outline-only
 * text. The reference used a fixed 165px font + `-webkit-text-stroke` for the
 * outline variant; recreated here with Tailwind + the site's own palette
 * instead of the reference's plain black/white.
 */
export default function ServicesMarquee({ label }: ServicesMarqueeProps) {
  const items = Array.from({ length: 8 });

  return (
    <div className="overflow-hidden border-y border-[var(--color-border)] py-4">
      <div className="marquee-track" style={{ animationDuration: "26s" }}>
        {items.map((_, i) => (
          <span
            key={i}
            className="mx-6 select-none whitespace-nowrap text-[clamp(2.5rem,8vw,6rem)] font-semibold uppercase leading-none"
            style={
              i % 2 === 0
                ? { color: "#f4f1ea" }
                : {
                    color: "transparent",
                    WebkitTextStroke: "1px rgba(244, 241, 234, 0.5)",
                  }
            }
          >
            {label} <span className="accent-gradient-text">—</span>
          </span>
        ))}
      </div>
    </div>
  );
}
