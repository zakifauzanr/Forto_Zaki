import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import SectionTitle from "../component/atom/SectionTitle";

export default function ExperiencePage() {
  const [selectedId, setSelectedId] = useState(null);

  const experiences = [
    {
      id: 1,
      role: "IT Software Developer Intern",
      company: "PT UPSENSE Teknologi Indonesia",
      period: "Oct 2025 - Present",
      description: [
        "Maintain and support Laravel-based web applications, developing new features and improvements based on client requirements.",
        "Actively participate in project meetings and provide technical recommendations to improve system performance and UX.",
      ],
      media: ["/images/upsense-1.jpg", "/images/upsense-2.jpg"],
    },
    {
      id: 2,
      role: "Full-stack Developer Intern",
      company: "Telkom Indonesia",
      period: "Feb - Aug 2025",
      description: [
        "Developed and maintained an internal dashboard to monitor company contract data.",
        "Handled two full-stack website projects and one Telegram bot for contract reminders.",
        "Migrated more than 10,000 data entries to MySQL while maintaining data integrity and consistency.",
      ],
      media: ["/images/telkom-1.jpg", "/images/telkom-2.jpg"],
    },
    {
      id: 3,
      role: "IT Support",
      company: "UPTD DISPORA East Kalimantan Province",
      period: "Feb - Apr 2024",
      description: [
        "Conducted inventory audits and internal mail registration.",
        "Designed and developed a web-based archive system to digitize organizational documents.",
        "Analyzed the latest regulations and presented the findings to relevant staff.",
      ],
      media: ["/images/dispora-1.jpg"],
    },
    {
      id: 4,
      role: "Web Programming Laboratory Assistant",
      company: "Mulawarman University",
      period: "Feb - May 2024",
      description: [
        "Developed and delivered the Web Programming practicum curriculum for 40+ students.",
        "Taught HTML, CSS, JavaScript, PHP, and Bootstrap with a real-world approach.",
        "Designed final projects that trained problem-solving and teamwork.",
      ],
      media: ["/images/lab-web-1.jpg", "/images/lab-web-2.jpg"],
    },
    {
      id: 5,
      role: "Introduction to IT Laboratory Assistant",
      company: "Mulawarman University",
      period: "Aug - Dec 2024",
      description: [
        "Mentored first-year students across 8 introductory information technology practicum sessions.",
        "Taught Microsoft Word, Excel, and Canva as foundational digital skills.",
        "Designed final projects combining data processing and visual design.",
      ],
      media: ["/images/lab-it-1.jpg"],
    },
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelectedId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedId]);

  const selected = experiences.find((exp) => exp.id === selectedId);

  return (
    <section className="mx-auto min-h-screen max-w-[1400px] px-5 pb-8 pt-4 lg:px-10">
      <SectionTitle
        ghost="Journey"
        label="Career"
        title="Professional Experience"
        description="A showcase of professional work experience and contributions in technology"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {experiences.map((exp, idx) => (
          <motion.button
            type="button"
            key={exp.id}
            onClick={() => setSelectedId(exp.id)}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: idx * 0.04 }}
            className="card flex h-full flex-col p-6 text-left transition-transform hover:-translate-y-1"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink/55">{exp.period}</p>
              <span className="font-display text-2xl leading-none text-ink/15" aria-hidden="true">
                0{idx + 1}
              </span>
            </div>
            <h3 className="mt-4 font-display text-2xl uppercase leading-[0.95]">{exp.role}</h3>
            <p className="mt-2 text-sm font-semibold text-ink/60">{exp.company}</p>
            <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-ink/60">{exp.description[0]}</p>
            <span className="mt-auto pt-5 text-[11px] font-bold uppercase tracking-wider text-accent">
              View details →
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedId(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.role}
          >
            <motion.div
              onClick={(event) => event.stopPropagation()}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.25 }}
              className="card max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6 lg:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink/55">
                    {selected.period}
                  </p>
                  <h2 className="mt-2 font-display text-3xl uppercase leading-[0.95]">{selected.role}</h2>
                  <p className="mt-2 text-sm font-semibold text-ink/60">{selected.company}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label="Close details"
                  className="icon-circle shrink-0"
                >
                  <X size={16} />
                </button>
              </div>

              <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
                {selected.description.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-ink/70">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {selected.media?.length > 0 && (
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {selected.media.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt={`${selected.role} media ${i + 1}`}
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                      className="h-48 w-full rounded-2xl object-cover ring-1 ring-white/10"
                    />
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
