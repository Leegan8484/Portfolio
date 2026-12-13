import { ArrowUp, Cloud, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { RESUME_PROFILE } from '@/data/resume';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'AWS', href: '#aws' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-slate-200/80 dark:border-sky-500/15 bg-white/60 dark:bg-[#080D1A]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
                <Cloud className="h-4 w-4" />
              </div>
              <span className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                {RESUME_PROFILE.name}
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md">
              Cloud Computing, DevOps &amp; AWS Engineer (Fresher) — Karur, Tamil Nadu, India.
            </p>
          </div>

          <nav aria-label="Footer Quick Links" className="flex flex-wrap gap-x-5 gap-y-2">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-slate-600 dark:text-slate-400 hover:text-sky-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={RESUME_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl glass-panel text-slate-600 dark:text-slate-300 hover:text-sky-400 hover:border-sky-400/50 transition-all"
            >
              <FaGithub className="h-4 w-4" />
            </a>
            <a
              href={RESUME_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl glass-panel text-slate-600 dark:text-slate-300 hover:text-sky-400 hover:border-sky-400/50 transition-all"
            >
              <FaLinkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${RESUME_PROFILE.email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl glass-panel text-slate-600 dark:text-slate-300 hover:text-sky-400 hover:border-sky-400/50 transition-all"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-glow hover:-translate-y-0.5 transition-transform"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200/70 dark:border-slate-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} {RESUME_PROFILE.name}. Crafted with React, TypeScript, Tailwind CSS &amp; Framer Motion.</p>
          <p>Portfolio content sourced from verified CV.</p>
        </div>
      </div>
    </footer>
  );
}
