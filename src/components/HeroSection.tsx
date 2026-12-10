import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { triggerResumeDownload } from '../utils/resumeDownload';
import { ProjectImage } from './ProjectImage';

export function HeroSection() {
  const [resumeNotice, setResumeNotice] = useState<string | null>(null);
  const [checkingResume, setCheckingResume] = useState(false);

  const handleDownloadResume = async () => {
    setCheckingResume(true);
    setResumeNotice(null);
    const result = await triggerResumeDownload();
    setCheckingResume(false);
    if (result.status === 'missing') {
      setResumeNotice(result.message);
    }
  };

  return (
    <section
      id="hero"
      className="relative border-b border-slate-800/70 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <div className="mb-4 flex flex-wrap items-center gap-2 text-sm font-medium text-blue-400">
              <span>{PROFILE.university}</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="text-slate-400">Portfolio</span>
            </div>

            <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
              {PROFILE.name}
            </h1>

            <p className="mt-4 text-lg font-medium text-blue-300 sm:text-xl">
              {PROFILE.role}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {PROFILE.heroIntro}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060D1A]"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleDownloadResume}
                disabled={checkingResume}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-slate-700 bg-[#0C1930] px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors duration-150 hover:border-blue-500/60 hover:bg-[#102240] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060D1A] disabled:opacity-60"
              >
                <Download className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>{checkingResume ? 'Checking PDF...' : 'Download Resume'}</span>
              </button>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-slate-800 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-slate-700 hover:bg-slate-800/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060D1A]"
              >
                <Mail className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>

            {resumeNotice && (
              <p
                role="status"
                className="mt-4 max-w-xl rounded-lg border border-blue-500/30 bg-blue-950/40 px-4 py-2.5 text-sm text-blue-200"
              >
                {resumeNotice}
              </p>
            )}

            {/* Social Profile Links */}
            <div className="mt-8 flex items-center gap-4 border-t border-slate-800/80 pt-6">
              <span className="text-sm text-slate-400">Profiles</span>
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abdul Wahhab on GitHub"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-800 bg-[#0A1426] px-3.5 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-blue-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <Github className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abdul Wahhab on LinkedIn"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-800 bg-[#0A1426] px-3.5 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-blue-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <Linkedin className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Matching-Height Architectural Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-800/90 bg-[#091326] sm:min-h-[340px]">
              <ProjectImage
                src="/src/assets/images/hero_ai_architecture_1796218236262.jpg"
                alt="Abstract geometric prism architecture in dark navy and cobalt blue"
                fallbackTitle="AI & Systems Engineering"
                className="h-full w-full object-cover lg:h-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060D1A]/80 via-transparent to-transparent"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
