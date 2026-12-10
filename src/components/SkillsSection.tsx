import { motion } from 'motion/react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-400">03. Technical Skills</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Languages, tools, and foundations
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            Technologies and concepts I work with across coursework and personal software projects.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.3,
                delay: index * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0B162C] p-6"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-800/80 pb-3">
                  <h3 className="text-lg font-semibold text-slate-50">
                    {category.title}
                  </h3>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    0{index + 1}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {category.description}
                </p>
              </div>

              <ul className="mt-5 divide-y divide-slate-800/70 border-t border-slate-800/70">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center justify-between py-2.5 text-sm font-medium text-slate-100"
                  >
                    <span>{skill}</span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-xs text-blue-400"
                    >
                      —
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
