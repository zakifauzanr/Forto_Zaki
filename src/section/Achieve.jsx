import { Download } from 'lucide-react';
import SectionTitle from '../component/atom/SectionTitle';

const achievements = [
  {
    title: "Top Mentees Outstanding Performances",
    date: "4 Aug 2025",
    points: [
      "Top 20 out of 200 mentees in the Digistar Internship program at Telkom Indonesia."
    ]
  },
  {
    title: "Delegates of Istanbul Youth Summit",
    date: "21 Apr 2021 – 23 Apr 2021",
    points: [
      "Selected from 600 applicants",
      "Created a project about the Guru Penggerak program"
    ]
  },
  {
    title: "Delegates of International Wonderful Education",
    date: "23 Apr 2021 – 24 Apr 2021",
    points: [
      "Served as a delegate at the International Youth Conference in Istanbul, Turkey.",
      "Brought Indonesian education issues to stakeholders in the program"
    ]
  }
];

export default function Achieve() {
    return (
        <section id="award" className="mx-auto mt-16 max-w-[1400px] px-5 lg:mt-24 lg:px-10" data-aos="fade-up">
            <SectionTitle
                ghost="Achievements"
                label="Recognition"
                title="Achievements"
                action={
                    <a href="cv/CV_ATS.pdf" download="CV_ATS.pdf" className="pill-dark">
                        Download CV <Download size={16} />
                    </a>
                }
            />

            <div className="flex flex-col gap-4">
                {achievements.map((item, idx) => (
                    <article key={idx} className="card flex flex-col p-6 lg:p-8">
                        <div className="flex items-start justify-between gap-4">
                            <span className="font-display text-4xl leading-none text-ink/15" aria-hidden="true">
                                0{idx + 1}
                            </span>
                            <span className="rounded-full bg-ink/5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-ink/55">
                                {item.date}
                            </span>
                        </div>
                        <h3 className="mt-4 font-display text-2xl uppercase leading-[0.95] lg:text-3xl">
                            {item.title}
                        </h3>
                        <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
                            {item.points.map((point, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-ink/65">
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>
        </section>
    );
}
