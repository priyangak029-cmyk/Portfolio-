import { portfolioData } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="reveal-section border-b border-[#DCE6F5] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#0284C7]">About Me</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B1D3A] sm:text-3xl [text-wrap:balance]">
              {portfolioData.about.heading}
            </h2>

            <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-[#DCE6F5] bg-[#F4F8FF] p-5">
              {portfolioData.about.highlights.map((item) => (
                <div key={item.label}>
                  <p className="text-xs text-[#64748B]">{item.label}</p>
                  <p className="mt-1 font-display text-sm font-semibold tabular-nums text-[#0B1D3A]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center space-y-5 lg:col-span-7">
            {portfolioData.about.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="text-base leading-[1.7] text-[#334155]">
                {paragraph}
              </p>
            ))}

            <div className="rounded-xl border border-[#DCE6F5] bg-[#F8FBFF] p-4 text-sm leading-relaxed text-[#475569]">
              {portfolioData.about.editableNote}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
