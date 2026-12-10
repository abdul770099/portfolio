import { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectImage } from './ProjectImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030712]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#0B162C] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-video w-full overflow-hidden border-b border-slate-800 bg-[#081224]">
          <ProjectImage
            src={project.image}
            alt={`${project.title} visual preview`}
            fallbackTitle={project.title}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-[#060D1A]/85 text-slate-200 transition-colors hover:bg-[#060D1A] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-blue-400">
            <span>{project.category}</span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span className="font-mono text-slate-400">
              {project.technologies.join(' · ')}
            </span>
          </div>

          <h3
            id="project-modal-title"
            className="mt-2 text-2xl font-semibold text-slate-50"
          >
            {project.title}
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            {project.implementationDetails}
          </p>

          <div className="mt-6 border-t border-slate-800/80 pt-5">
            <h4 className="text-sm font-semibold text-slate-100">
              Key Implementation Highlights
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex items-baseline gap-2.5">
                  <span aria-hidden="true" className="text-blue-400">
                    ·
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-5">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View Repository on GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
