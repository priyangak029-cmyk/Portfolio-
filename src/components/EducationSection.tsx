import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section id="education" className="reveal-section bg-[#0B1D3A] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium tracking-wide text-[#7DD3FC]">Education</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl [text-wrap:balance]">
              Academic background & engineering foundation
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#CBD5E1]">
              Pursuing undergraduate studies in Computer Science and Engineering with a focus on software development and core computing principles.
            </p>
          </div>

          <div className="lg:col-span-7">
            <article className="rounded-2xl border border-[#1E3A6D] bg-[#132D56] p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-[#1E4079] pb-6 sm:flex-row sm:items-start">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#254B8C] bg-[#0B1D3A] text-[#7DD3FC]">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-wide text-white">
                      {portfolioData.education.degree}
                    </h3>
                    <p className="mt-1 text-base font-medium text-[#E0F2FE]">
                      {portfolioData.education.institution}
                    </p>
                    <p className="mt-1 text-sm text-[#94A3B8]">
                      {portfolioData.education.locationPlaceholder}
                    </p>
                  </div>
                </div>

                <span className="font-mono text-sm font-medium tabular-nums text-[#7DD3FC] whitespace-nowrap shrink-0">
                  {portfolioData.education.duration}
                </span>
              </div>

              <div className="mt-6 text-sm leading-relaxed text-[#CBD5E1]">
                {portfolioData.education.courseworkPlaceholder}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
