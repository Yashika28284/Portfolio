import { useState } from "react";
import { Check, Copy, Phone } from "lucide-react";
import { usePortfolio } from "../hooks/usePortfolio";
import SocialLinks from "./SocialLinks";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const { profile } = usePortfolio();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.social.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — silently ignore
    }
  };

  return (
    <footer id="contact" className="border-t border-[var(--color-border)] px-6 pt-20 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="hero-heading text-2xl font-semibold">{profile.name}</p>
            <p className="mt-2 text-sm text-[var(--color-muted)]">{profile.specialization}</p>
            <p className="mt-1 text-sm text-[var(--color-muted)]">{profile.location}</p>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold tracking-[0.2em] text-[var(--color-muted)]">
              NAVIGATE
            </h4>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#d8d8d8] transition-colors hover:text-[#f4f1ea]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold tracking-[0.2em] text-[var(--color-muted)]">
              REACH OUT
            </h4>
            <div className="flex flex-col gap-3">
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 text-left text-sm text-[#d8d8d8] transition-colors hover:text-[#f4f1ea]"
              >
                {profile.social.email}
                {copied ? (
                  <Check size={14} className="text-[#22c55e]" />
                ) : (
                  <Copy size={14} className="text-[var(--color-muted)]" />
                )}
              </button>

              {profile.social.phone && (
                <a
                  href={`tel:${profile.social.phone}`}
                  className="flex items-center gap-2 text-sm text-[#d8d8d8] transition-colors hover:text-[#f4f1ea]"
                >
                  <Phone size={14} className="text-[var(--color-muted)]" />
                  {profile.social.phone}
                </a>
              )}

              <div className="mt-2">
                <SocialLinks social={profile.social} />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-[var(--color-border)] py-6 text-xs text-[var(--color-muted)] md:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p>Built with React, TypeScript & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
