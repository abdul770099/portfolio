import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-400">06. Contact</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Get in touch
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            Feel free to reach out directly via email or phone, or connect on GitHub and LinkedIn.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2"
        >
          {/* GitHub */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0B162C] p-6">
            <div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-blue-400">
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </div>
              <p className="mt-2.5 text-lg font-semibold text-slate-50">
                github.com/abdul770099
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Source code repositories and coursework implementations.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-4">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>Open GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => handleCopy('github', PROFILE.githubUrl)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-[#081224] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                {copiedKey === 'github' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* LinkedIn */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0B162C] p-6">
            <div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-blue-400">
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </div>
              <p className="mt-2.5 text-lg font-semibold text-slate-50">
                Abdul Wahhab
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Academic profile, updates, and professional networking.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-4">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>Open LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => handleCopy('linkedin', PROFILE.linkedinUrl)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-[#081224] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                {copiedKey === 'linkedin' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0B162C] p-6">
            <div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-blue-400">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email</span>
              </div>
              <p className="mt-2.5 font-mono text-base font-medium text-slate-100 break-all">
                {PROFILE.email}
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Direct inquiries, project collaboration, and internships.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={() => handleCopy('email', PROFILE.email)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-[#081224] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                {copiedKey === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Number */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0B162C] p-6">
            <div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-blue-400">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Mobile</span>
              </div>
              <p className="mt-2.5 font-mono text-base font-medium text-slate-100 tabular-nums">
                {PROFILE.phone}
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Available for phone calls and direct messaging.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-4">
              <a
                href={`tel:+91${PROFILE.phone}`}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call Mobile</span>
              </a>

              <button
                type="button"
                onClick={() => handleCopy('phone', PROFILE.phone)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-[#081224] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                {copiedKey === 'phone' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>Copy Number</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
