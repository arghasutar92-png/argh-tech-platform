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
            className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white"
            aria-label="Argh Tech home"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/15">
              <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8] shadow-[0_0_14px_#38BDF8]" />
            </span>
            Argh Tech
          </a>
          <p className="mt-3 text-sm text-slate-400">
            Custom Next.js websites &amp; smart lead automation.
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Purba Devipur, South 24 Parganas, West Bengal
          </p>
        </div>

        <nav aria-label="Social links" className="flex items-center gap-3">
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
        <div className="mx-auto max-w-7xl py-5 text-center text-xs text-slate-500 sm:text-left">
          © 2026 Argh Tech. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
