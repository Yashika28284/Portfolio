import { Mail, Globe } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./BrandIcons";
import type { SocialLinks as SocialLinksType } from "../types/portfolio";

interface Props {
  social: SocialLinksType;
  variant?: "pill" | "plain";
}

const ICON_MAP = {
  github: GithubIcon,
  instagram: InstagramIcon,
  linkedin: LinkedinIcon,
  email: Mail,
  website: Globe,
} as const;

function hrefFor(key: string, value: string) {
  if (key === "email") return `mailto:${value}`;
  return value;
}

export default function SocialLinks({ social, variant = "pill" }: Props) {
  const entries = (Object.keys(ICON_MAP) as (keyof typeof ICON_MAP)[])
    .map((key) => ({ key, value: social[key] }))
    .filter((entry) => entry.value && entry.value.trim().length > 0);

  if (entries.length === 0) return null;

  return (
    <div className="flex items-center gap-3 flex-wrap">
      {entries.map(({ key, value }) => {
        const Icon = ICON_MAP[key];
        return (
          <a
            key={key}
            href={hrefFor(key, value)}
            target={key === "email" ? undefined : "_blank"}
            rel="noreferrer"
            aria-label={key}
            className={
              variant === "pill"
                ? "flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-white/[0.03] text-[#f4f1ea] transition-all duration-300 hover:border-transparent hover:text-white hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgba(168,85,247,0.4)]"
                : "flex items-center gap-2 text-sm text-[var(--color-muted)] transition-colors hover:text-[#f4f1ea]"
            }
          >
            <Icon size={variant === "pill" ? 16 : 15} strokeWidth={1.75} />
          </a>
        );
      })}
    </div>
  );
}
