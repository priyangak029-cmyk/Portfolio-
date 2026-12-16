import { useState } from 'react';
import { portfolioData, SkillItem } from '../data/portfolioData';

type SkillFilter = 'All' | SkillItem['category'];

interface SkillsSectionProps {
  isVisible: boolean;
}

export function SkillsSection({ isVisible }: SkillsSectionProps) {
  const [filter, setFilter] = useState<SkillFilter>('All');

  const categories: SkillFilter[] = ['All', 'Languages', 'Web Technologies'];
  const filteredSkills =
    filter === 'All'
      ? portfolioData.skills
      : portfolioData.skills.filter((skill) => skill.category === filter);

  return (
    <section id="skills" className="reveal-section border-b border-[#DCE6F5] bg-[#F4F8FF] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0284C7]">Technical Skills</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B1D3A] sm:text-3xl [text-wrap:balance]">
              Core programming languages & web foundations
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Skills cultivated through Computer Science Engineering coursework and hands-on coding practice. Indicator percentages are editable placeholders.
            </p>
          </div>

          {/* Functional Interactive Filter Tabs */}
          <div
            role="group"
            aria-label="Filter skills by category"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-[#DCE6F5] bg-white p-1"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                aria-pressed={filter === category}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] ${
                  filter === category
                    ? 'bg-[#0B1D3A] text-white'
                    : 'text-[#475569] hover:bg-[#F4F8FF] hover:text-[#0B1D3A]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Grid of Skill Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => (
            <article
              key={skill.id}
              className="flex flex-col justify-between rounded-xl border border-[#DCE6F5] bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-lg font-bold text-[#0B1D3A]">
                    {skill.name}
                  </h3>
                  <span className="font-mono text-xs font-medium tabular-nums text-[#0284C7]">
                    {skill.progress}%
                  </span>
                </div>

                <p className="mt-1 text-xs text-[#64748B]">
                  {skill.category} <span aria-hidden="true">·</span> {skill.levelLabel}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                  {skill.focus}
                </p>
              </div>

              <div className="mt-6">
                <div
                  role="progressbar"
                  aria-label={`${skill.name} skill indicator`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={skill.progress}
                  className="h-2 w-full overflow-hidden rounded-full bg-[#E0F2FE]"
                >
                  <div
                    className="skill-bar-fill h-full w-full rounded-full bg-gradient-to-r from-[#0B1D3A] to-[#0284C7]"
                    style={{
                      transform: `scaleX(${isVisible ? skill.progress / 100 : 0.08})`,
                    }}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
