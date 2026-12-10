import { useState } from 'react';
import { motion } from 'motion/react';
import { Download, FileText, FolderOpen } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { triggerResumeDownload } from '../utils/resumeDownload';

export function ResumeSection() {
  const [checking, setChecking] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleDownload = async () => {
    setChecking(true);
    setStatusMessage(null);
    const result = await triggerResumeDownload();
    setChecking(false);

    if (result.status === 'downloaded') {
      setStatusMessage('Resume download started.');
    } else {
      setStatusMessage(result.message);
    }
  };

  return (
    <section
      id="resume"
      className="border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-slate-800/90 bg-[#0B162C] p-6 sm:p-10"
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-400">05. Resume</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
                Curriculum Vitae
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Download a PDF copy of my resume covering my B.Tech AI &amp; ML coursework at REVA University, technical skills, and software projects.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <FolderOpen className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>PDF Location:</span>
                <code className="font-mono text-slate-200">
                  {PROFILE.resumeLocationNote}
                </code>
              </div>
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end shrink-0">
              <button
                type="button"
                onClick={handleDownload}
                disabled={checking}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B162C] disabled:opacity-60"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{checking ? 'Checking PDF...' : 'Download Resume'}</span>
              </button>

              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <FileText className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>PDF format · Abdul_Wahhab_Resume.pdf</span>
              </div>
            </div>
          </div>

          {statusMessage && (
            <p
              role="status"
              className="mt-6 rounded-lg border border-blue-500/30 bg-blue-950/40 px-4 py-3 text-sm text-blue-200"
            >
              {statusMessage}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
