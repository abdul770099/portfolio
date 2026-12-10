import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Check, GraduationCap, MapPin, Pencil, X } from 'lucide-react';
import { EDUCATION_DATA, PROFILE } from '../data/portfolioData';

const STORAGE_KEY = 'portfolio_graduation_year';

export function EducationSection() {
  const [graduationYear, setGraduationYear] = useState<string>(
    PROFILE.defaultGraduationYear
  );
  const [isEditing, setIsEditing] = useState(false);
  const [draftYear, setDraftYear] = useState<string>(
    PROFILE.defaultGraduationYear
  );
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && /^\d{4}$/.test(saved)) {
        setGraduationYear(saved);
        setDraftYear(saved);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const handleStartEdit = () => {
    setDraftYear(graduationYear);
    setValidationError(null);
    setIsEditing(true);
  };

  const handleSaveYear = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftYear.trim();
    if (!/^\d{4}$/.test(trimmed)) {
      setValidationError('Enter a valid 4-digit graduation year (e.g., 2028).');
      return;
    }
    setGraduationYear(trimmed);
    setValidationError(null);
    setIsEditing(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, trimmed);
    } catch {
      // Ignore storage restrictions
    }
  };

  const handleCancelEdit = () => {
    setDraftYear(graduationYear);
    setValidationError(null);
    setIsEditing(false);
  };

  return (
    <section
      id="education"
      className="border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Section Title Column */}
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-blue-400">02. Education</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Academic background
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Pursuing undergraduate engineering studies with a specialization in Artificial Intelligence and Machine Learning.
            </p>
          </div>

          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <div className="rounded-2xl border border-slate-800/90 bg-[#0B162C] p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-6 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-start">
                <div>
                  <div className="flex items-center gap-2 text-sm font-medium text-blue-400">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>Undergraduate Degree</span>
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-slate-50 sm:text-2xl">
                    {EDUCATION_DATA.degree}
                  </h3>
                  <div className="mt-2 flex items-center gap-1.5 text-sm text-slate-300">
                    <MapPin className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    <span>{EDUCATION_DATA.institution}</span>
                  </div>
                </div>

                {/* Editable Graduation Year Field */}
                <div className="shrink-0 sm:text-right">
                  <span className="block text-xs font-medium text-slate-400">
                    Expected Graduation
                  </span>

                  {!isEditing ? (
                    <div className="mt-1 flex items-center gap-2 sm:justify-end">
                      <span className="font-mono text-lg font-semibold text-slate-100 tabular-nums">
                        {graduationYear}
                      </span>
                      <button
                        type="button"
                        onClick={handleStartEdit}
                        aria-label="Edit graduation year"
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-slate-700/80 bg-[#081224] px-2.5 py-1 text-xs font-medium text-slate-300 transition-colors hover:border-blue-500/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        <Pencil className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                        <span>Edit Year</span>
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSaveYear}
                      className="mt-1.5 flex flex-col items-start gap-2 sm:items-end"
                    >
                      <div className="flex items-center gap-1.5">
                        <label htmlFor="graduation-year-input" className="sr-only">
                          Expected graduation year
                        </label>
                        <input
                          id="graduation-year-input"
                          type="text"
                          inputMode="numeric"
                          maxLength={4}
                          value={draftYear}
                          onChange={(e) => setDraftYear(e.target.value)}
                          placeholder="YYYY"
                          className="w-24 rounded-md border border-blue-500/60 bg-[#060D1A] px-2.5 py-1.5 font-mono text-sm text-slate-100 tabular-nums focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                          type="submit"
                          aria-label="Save graduation year"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-blue-600 text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                        >
                          <Check className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={handleCancelEdit}
                          aria-label="Cancel editing graduation year"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-700 bg-[#081224] text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                        >
                          <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      {validationError && (
                        <p className="text-xs text-rose-400" role="alert">
                          {validationError}
                        </p>
                      )}
                    </form>
                  )}

                  <p className="mt-1.5 text-xs text-slate-500">
                    Editable in UI or{' '}
                    <code className="text-slate-400">portfolioData.ts</code>
                  </p>
                </div>
              </div>

              <div className="pt-6">
                <h4 className="text-sm font-medium text-slate-200">
                  Core Areas of Study
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 text-sm text-slate-300 sm:grid-cols-2">
                  {EDUCATION_DATA.courseworkFocus.map((topic) => (
                    <li key={topic} className="flex items-baseline gap-2">
                      <span aria-hidden="true" className="text-blue-400">
                        ·
                      </span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
