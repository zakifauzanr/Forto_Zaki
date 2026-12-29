import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import SectionTitle from "../component/atom/SectionTitle";
import DataExperience from "../data/dataExperience";

export default function Work() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="work" className="mx-auto mt-16 max-w-[1400px] px-5 lg:mt-24 lg:px-10" data-aos="fade-up">
      <SectionTitle ghost="Experience" label="Work history" title="Experience" />

      <div className="space-y-3">
        {DataExperience.map((exp, idx) => {
          const active = activeIndex === idx;
          return (
            <article key={exp.id} className="card overflow-hidden">
              <button
                type="button"
                onClick={() => setActiveIndex(active ? -1 : idx)}
                aria-expanded={active}
                className="flex w-full items-center gap-4 p-5 text-left lg:gap-6 lg:p-8"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-2 ring-1 ring-white/10 lg:h-16 lg:w-16">
                  {exp.logo ? (
                    <img src={exp.logo} alt={`${exp.company} logo`} className="h-full w-full object-contain" />
                  ) : (
                    <span className="font-display text-2xl">{exp.company.charAt(0)}</span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink/55">{exp.period}</p>
                  <h3 className="mt-1 font-display text-2xl uppercase leading-[0.95] sm:text-3xl lg:text-4xl">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-ink/65">{exp.company}</p>
                </div>
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-1 ring-white/10"
                  aria-hidden="true"
                >
                  {active ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {active && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-white/10 px-5 pb-6 pt-5 lg:px-8 lg:pb-8">
                      <ul className="space-y-3">
                        {exp.description.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm leading-relaxed text-ink/70 lg:text-[15px]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      {exp.skills && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {exp.skills.map((skill, i) => (
                            <span key={i} className="tag">{skill}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          );
        })}
      </div>
    </section>
  );
}
