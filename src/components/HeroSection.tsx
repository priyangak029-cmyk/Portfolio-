import { ArrowRight, Mail, User } from 'lucide-react';
import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="home" className="border-b border-[#DCE6F5] bg-gradient-to-b from-[#F4F8FF] to-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Primary Identity & Actions */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium tracking-normal text-[#0284C7]">
              {portfolioData.profile.role}
            </p>

            <h1 className="mt-3 font-display text-[clamp(2.5rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#0B1D3A] [text-wrap:balance]">
              {portfolioData.profile.name}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-[1.68] text-[#334155] sm:text-lg">
              {portfolioData.profile.welcomeMessage}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0B1D3A] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#132D56] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                <span>View My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-6 py-3 text-sm font-semibold text-[#0B1D3A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0284C7] hover:bg-[#F4F8FF] hover:text-[#0284C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>
          </div>

          {/* Right Column: Profile Image Placeholder Frame */}
          <div className="flex flex-col lg:col-span-5">
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#DCE6F5] bg-[#E0F2FE]/40 shadow-sm">
              {!imageError ? (
                <img
                  src={portfolioData.profile.profileImage}
                  alt={portfolioData.profile.profileImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="aspect-square w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex aspect-square w-full flex-col items-center justify-center bg-gradient-to-br from-[#E0F2FE] via-[#F4F8FF] to-white p-8 text-center lg:h-full">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#BAE6FD] bg-white text-[#0B1D3A]">
                    <User className="h-9 w-9" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-display text-lg font-semibold text-[#0B1D3A]">
                    {portfolioData.profile.name}
                  </p>
                  <p className="mt-1 text-sm text-[#475569]">Profile Image Placeholder</p>
                </div>
              )}
            </div>
            <p className="mt-2.5 text-xs text-[#64748B]">
              {portfolioData.profile.profileCaption}
            </p>
          </div>
        </div>

        {/* Full-Width Academic & Focus Summary Row */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-[#DCE6F5] pt-8 sm:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-[#64748B]">Program</p>
            <p className="mt-1 font-display text-base font-semibold text-[#0B1D3A]">
              B.E. Computer Science
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#64748B]">Institution</p>
            <p className="mt-1 font-display text-base font-semibold text-[#0B1D3A]">
              Sathyabama Institute
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#64748B]">Batch Timeline</p>
            <p className="mt-1 font-mono text-base font-medium tabular-nums text-[#0B1D3A]">
              2026–2029
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#64748B]">Internship Status</p>
            <p className="mt-1 font-display text-base font-semibold text-[#0284C7]">
              {portfolioData.profile.availability}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
