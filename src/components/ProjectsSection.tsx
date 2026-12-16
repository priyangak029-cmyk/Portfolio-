import { ArrowUpRight, Code2, ExternalLink, FolderGit2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { portfolioData, ProjectItem } from '../data/portfolioData';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedProject) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="reveal-section border-b border-[#DCE6F5] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#0284C7]">Projects</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B1D3A] sm:text-3xl [text-wrap:balance]">
            Editable project showcase templates
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">
            Structured project slots ready for your coursework, lab builds, and personal applications. Replace the placeholder titles, descriptions, and links in one configuration file as you publish work.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {portfolioData.projects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE6F5] bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              {/* 4:3 Media Thumbnail with Resilient Fallback */}
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#DCE6F5] bg-[#F4F8FF]">
                {!failedImages[project.id] ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                    }
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#E0F2FE] to-[#F4F8FF] p-6 text-center">
                    <Code2 className="h-8 w-8 text-[#0B1D3A]" aria-hidden="true" />
                    <p className="mt-2 font-display text-sm font-semibold text-[#0B1D3A]">
                      {project.title}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium text-[#64748B]">
                    <span className="font-mono tabular-nums text-[#0284C7]">{project.index}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{project.category}</span>
                  </p>

                  <h3 className="mt-2 font-display text-lg font-bold text-[#0B1D3A]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#EDF2FA] pt-4">
                  <p className="text-xs font-medium text-[#334155]">
                    {project.technologies.join(' · ')}
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#DCE6F5] bg-[#F4F8FF] px-4 py-2.5 text-sm font-semibold text-[#0B1D3A] whitespace-nowrap transition-colors duration-150 hover:border-[#0B1D3A] hover:bg-[#0B1D3A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07142B]/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[#DCE6F5] bg-white shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#DCE6F5] px-6 py-5">
              <div>
                <p className="text-xs font-medium text-[#64748B]">
                  <span className="font-mono tabular-nums text-[#0284C7]">
                    {selectedProject.index}
                  </span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{selectedProject.category}</span>
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-xl font-bold text-[#0B1D3A]"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCE6F5] text-[#475569] transition-colors hover:bg-[#F4F8FF] hover:text-[#0B1D3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div>
                <h4 className="text-xs font-semibold tracking-wide text-[#64748B]">
                  Project Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                  {selectedProject.summary}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wide text-[#64748B]">
                  Technologies Used
                </h4>
                <p className="mt-1.5 text-sm font-medium text-[#0B1D3A]">
                  {selectedProject.technologies.join(' · ')}
                </p>
              </div>

              <div className="rounded-xl border border-[#DCE6F5] bg-[#F4F8FF] p-4">
                <p className="text-xs font-semibold text-[#0B1D3A]">
                  How to customize this placeholder
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  {selectedProject.placeholderGuide}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {selectedProject.liveUrl !== '#' ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0B1D3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#132D56]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Open Live Demo</span>
                  </a>
                ) : (
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0B1D3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#132D56]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Request Demo / Code Walkthrough</span>
                  </a>
                )}

                {selectedProject.repoUrl !== '#' ? (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#DCE6F5] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1D3A] transition-colors hover:border-[#0284C7] hover:text-[#0284C7]"
                  >
                    <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                    <span>Source Code</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#DCE6F5] bg-white px-5 py-2.5 text-sm font-semibold text-[#475569] transition-colors hover:bg-[#F4F8FF] hover:text-[#0B1D3A]"
                  >
                    Close Preview
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
