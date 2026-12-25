import Image from "next/image";
import { BriefcaseBusiness, CodeXml, Link } from "lucide-react";

const socialLinks = [
  {
    label: "Fiverr",
    href: "https://www.fiverr.com/",
    icon: BriefcaseBusiness,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/mynetwork/grow/",
    icon: Link,
  },
  {
    label: "GitHub",
    href: "https://github.com/",
    icon: CodeXml,
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#070B14] px-5 text-slate-300 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 py-10 sm:flex-row sm:items-center sm:justify-between sm:py-12">
        <div className="max-w-md">
          <a
            href="#top"
            className="inline-flex w-fit items-center"
            aria-label="Argh Tech home"
          >
            <Image
              src="/images/argh-tech-logo.png"
              alt="Argh Tech — Innovate & Empower"
              width={469}
              height={387}
              className="h-14 w-auto object-contain brightness-125"
            />
          </a>
          <p className="mt-3 text-sm text-slate-400">
            Custom Next.js websites &amp; smart lead automation.
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Purba Devipur, South 24 Parganas, West Bengal
          </p>
        </div>

        <nav
          aria-label="Social links"
          className="flex flex-wrap items-center gap-2 sm:gap-3"
        >
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-800 bg-white/[0.03] px-3.5 text-sm font-medium text-slate-300 transition-colors hover:border-blue-400/40 hover:bg-blue-400/[0.07] hover:text-white"
            >
              <Icon size={16} aria-hidden="true" />
              {label}
            </a>
          ))}
        </nav>
      </div>

      <div className="border-t border-slate-800/70">
        <div className="mx-auto max-w-7xl px-5 py-5 pb-32 text-center text-xs text-slate-500 sm:px-0 sm:pb-12 sm:text-left">
          © 2026 Argh Tech. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
