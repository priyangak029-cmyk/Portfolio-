import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-[#1E3A6D] bg-[#07142B] py-10 text-[#CBD5E1]">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-base font-bold text-white">
            {portfolioData.profile.name}
          </p>
          <p className="mt-1 text-xs text-[#94A3B8]">
            {portfolioData.education.degree} <span aria-hidden="true">·</span> {portfolioData.education.institution}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-sm">
          {portfolioData.navLinks.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="text-[#CBD5E1] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <p className="text-xs text-[#94A3B8]">
            &copy; {new Date().getFullYear()} {portfolioData.profile.name}
          </p>
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1E3A6D] bg-[#0B1D3A] text-[#7DD3FC] transition-colors hover:border-[#7DD3FC] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
