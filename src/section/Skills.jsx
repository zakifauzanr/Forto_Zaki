import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCss3, faFigma, faHtml5, faJava, faPhp, faPython, faWordpress, faReact, faLaravel, faBootstrap, faJs, faSvelte, faTailwindCss } from '@fortawesome/free-brands-svg-icons';
import { faDatabase, faFileExcel, faFilePowerpoint, faFileWord } from '@fortawesome/free-solid-svg-icons';
import { motion } from 'framer-motion';
import SectionTitle from '../component/atom/SectionTitle';

const skillCategories = [
  {
    title: "Frontend Stack",
    level: "Advanced",
    span: "md:col-span-3",
    toolsClass: "grid-cols-2 lg:grid-cols-4",
    tools: [
      { name: "React", icon: faReact },
      { name: "Svelte", icon: faSvelte },
      { name: "Tailwind CSS", icon: faTailwindCss },
      { name: "Bootstrap", icon: faBootstrap },
    ],
  },
  {
    title: "Backend & Frameworks",
    level: "Advanced",
    span: "md:col-span-3",
    toolsClass: "grid-cols-2 lg:grid-cols-4",
    tools: [
      { name: "Laravel", icon: faLaravel },
      { name: "FastAPI", icon: '' },
      { name: "NestJS", icon: '' },
      { name: "Next.js", icon: '' },
    ],
  },
  {
    title: "Web Native",
    level: "Advanced",
    span: "md:col-span-2",
    toolsClass: "grid-cols-2",
    tools: [
      { name: "HTML5", icon: faHtml5 },
      { name: "PHP", icon: faPhp },
      { name: "CSS3", icon: faCss3 },
      { name: "JavaScript", icon: faJs },
    ]
  },
  {
    title: "IT Skills",
    level: "Beginner",
    span: "md:col-span-2",
    toolsClass: "grid-cols-2",
    tools: [
      { name: "Python", icon: faPython },
      { name: "Java", icon: faJava },
      { name: "Database", icon: faDatabase },
      { name: "WordPress", icon: faWordpress },
    ]
  },
  {
    title: "Other Skills",
    level: "Intermediate",
    span: "sm:col-span-2 md:col-span-2",
    toolsClass: "grid-cols-2 sm:grid-cols-4 md:grid-cols-2",
    tools: [
      { name: "Figma", icon: faFigma },
      { name: "Excel", icon: faFileExcel },
      { name: "Word", icon: faFileWord },
      { name: "PowerPoint", icon: faFilePowerpoint },
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 26 } }
};

export default function Skills() {
    return (
        <section id="skills" className="mx-auto mt-16 max-w-[1400px] px-5 lg:mt-24 lg:px-10" data-aos="fade-up">
            <SectionTitle ghost="Capabilities" label="Toolkit" title="Skills & Tools" />

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-6 lg:gap-5"
            >
                {skillCategories.map((category, idx) => (
                    <motion.div
                        key={category.title}
                        variants={itemVariants}
                        className={`card flex flex-col gap-5 p-5 sm:p-6 lg:p-7 ${category.span}`}
                    >
                        <div className="flex items-start justify-between gap-3">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/45">
                                    0{idx + 1}
                                </p>
                                <h3 className="mt-2 font-display text-2xl uppercase leading-[0.95]">
                                    {category.title}
                                </h3>
                                <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-ink/50">
                                    {category.tools.length} tools
                                </p>
                            </div>
                            <span className="shrink-0 rounded-full bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-ink/65 ring-1 ring-white/10">
                                {category.level}
                            </span>
                        </div>

                        <div className={`grid gap-2.5 ${category.toolsClass}`}>
                            {category.tools.map((tool) => (
                                <div
                                    key={tool.name}
                                    className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-white/5 px-3 py-4 ring-1 ring-white/10 transition-colors hover:bg-white/10"
                                >
                                    {tool.icon ? (
                                        <FontAwesomeIcon icon={tool.icon} className="text-2xl text-ink/80" />
                                    ) : (
                                        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white/10 text-[9px] font-bold text-ink">
                                            {tool.name.slice(0, 2).toUpperCase()}
                                        </span>
                                    )}
                                    <span className="text-center text-[11px] font-semibold leading-tight text-ink/65">
                                        {tool.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
