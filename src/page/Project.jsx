import { useEffect } from 'react';
import PropTypes from 'prop-types';
import { ArrowUpRight } from 'lucide-react';
import DataProject from '../data/dataProject';
import ProjectCard from '../component/molecul/ProjectCard';
import SectionTitle from '../component/atom/SectionTitle';
import {
  CompactProjectCard,
  FeaturedProject,
  ProjectListRow,
  ShowcaseProject,
} from '../component/molecul/ProjectVariants';

function ProjectGroup({ index, title, note, count, children }) {
  return (
    <div className="mt-14">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="font-display text-sm text-accent">{index}</span>
          <h2 className="font-display text-2xl uppercase leading-none lg:text-3xl">{title}</h2>
          <span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-bold text-ink/55 ring-1 ring-white/10">
            {count}
          </span>
        </div>
        {note && (
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45">{note}</p>
        )}
      </div>
      {children}
    </div>
  );
}

ProjectGroup.propTypes = {
  index: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  note: PropTypes.string,
  count: PropTypes.number.isRequired,
  children: PropTypes.node.isRequired,
};

export default function Project() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const currentYear = new Date().getFullYear();
  const projectCurrentYear = DataProject.filter(
    (project) => project.Tahun === currentYear.toString()
  ).length;
  const totalProjects = DataProject.length;

  const highlighted = DataProject.find((project) => project.Highlight) || DataProject[0];
  const withoutHighlight = (items) =>
    items.filter((item) => item.id !== highlighted.id);

  const organizations = withoutHighlight(
    DataProject.filter((item) => item.Tipe === 'Organization')
  );
  const companies = withoutHighlight(
    DataProject.filter((item) => item.Tipe === 'Internship')
  );
  const recent = withoutHighlight(
    DataProject.filter((item) => item.Tipe === 'Recent')
  );
  const others = withoutHighlight(
    DataProject.filter((item) => ['Studi Independen', 'Trial Project'].includes(item.Tipe))
  );

  return (
    <section className="mx-auto min-h-screen max-w-[1400px] px-5 pb-8 pt-4 lg:px-10">
      <SectionTitle
        ghost="Archive"
        label="All work"
        title="All Projects"
        description="Kumpulan project yang telah saya kerjakan — organisasi, perusahaan, dan eksperimen pribadi."
      />

      <div className="grid grid-cols-2 gap-4 lg:gap-5">
        <div className="card p-6 lg:p-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink/55">
            Projects in {currentYear}
          </p>
          <p className="mt-2 font-display text-5xl leading-none lg:text-6xl">{projectCurrentYear}</p>
        </div>
        <div className="card p-6 lg:p-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink/55">Total projects</p>
          <p className="mt-2 font-display text-5xl leading-none lg:text-6xl">{totalProjects}</p>
        </div>
      </div>

      {highlighted && (
        <div className="mt-8 lg:mt-10">
          <FeaturedProject item={highlighted} />
        </div>
      )}

      {organizations.length > 0 && (
        <ProjectGroup
          index="01"
          title="Organization Projects"
          note="Student organizations & communities"
          count={organizations.length}
        >
          <div className="space-y-4 lg:space-y-5">
            {organizations.map((item, idx) => (
              <ShowcaseProject key={item.id} item={item} index={idx} />
            ))}
          </div>
        </ProjectGroup>
      )}

      {companies.length > 0 && (
        <ProjectGroup
          index="02"
          title="Company Projects"
          note="Internships & company builds"
          count={companies.length}
        >
          <div className="space-y-3">
            {companies.map((item, idx) => (
              <ProjectListRow key={item.id} item={item} index={idx} />
            ))}
          </div>
        </ProjectGroup>
      )}

      {recent.length > 0 && (
        <ProjectGroup
          index="03"
          title="Recent Projects"
          note="Latest work & experiments"
          count={recent.length}
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {recent.map((item) => (
              <ProjectCard key={item.id} item={item} />
            ))}
          </div>
        </ProjectGroup>
      )}

      {others.length > 0 && (
        <ProjectGroup
          index="04"
          title="Other Projects"
          note="Learning & side projects"
          count={others.length}
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
            {others.map((item) => (
              <CompactProjectCard key={item.id} item={item} />
            ))}
          </div>
        </ProjectGroup>
      )}

      <div className="mt-20 flex flex-col items-start justify-between gap-6 rounded-3xl bg-primary p-8 text-white lg:flex-row lg:items-center lg:p-12">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white">
            Let&apos;s work together<span>|</span>
          </p>
          <h2 className="mt-3 font-display text-3xl uppercase leading-[0.95] lg:text-5xl">
            Tertarik dengan hasil kerja saya?
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white">
            Hubungi saya untuk kolaborasi, proyek freelance, atau pertanyaan seputar teknologi.
          </p>
        </div>
        <a
          href="mailto:zakifauzanrabb@gmail.com"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-mist transition-colors hover:bg-mist hover:text-white"
        >
          Let&apos;s Talk <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}
