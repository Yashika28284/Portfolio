import { Quote } from "lucide-react";
import { usePortfolio } from "../hooks/usePortfolio";

export default function TestimonialsSection() {
  const { testimonials } = usePortfolio();

  if (testimonials.length === 0) return null;

  const loop = [...testimonials, ...testimonials];

  return (
    <section className="border-y border-[var(--color-border)] bg-[#0a0a0a] py-24">
      <h2 className="accent-gradient-text mb-12 px-6 text-3xl font-semibold md:px-10 md:text-4xl">
        What People Say
      </h2>

      <div className="overflow-hidden">
        <div className="marquee-track gap-6 px-6">
          {loop.map((t, i) => (
            <div
              key={`${t.id}-${i}`}
              className="w-[320px] flex-shrink-0 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 md:w-[380px]"
            >
              <Quote size={20} className="mb-4 text-[#a855f7]" />
              <p className="italic leading-relaxed text-[#d8d8d8]">"{t.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-black"
                  style={{ backgroundColor: t.avatarColor }}
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium uppercase tracking-wide text-[#f4f1ea]">
                    {t.name}
                  </p>
                  <p className="text-xs text-[var(--color-muted)]">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
