import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Github, Sparkles } from 'lucide-react';
import skeleton from '../../assets/Project/skeleton.jpg';

const projectPropType = PropTypes.shape({
  id: PropTypes.string.isRequired,
  Nama: PropTypes.string.isRequired,
  Deskripsi: PropTypes.string,
  Tools: PropTypes.string,
  Link: PropTypes.string,
  Github: PropTypes.string,
  Tipe: PropTypes.string,
  Tahun: PropTypes.string,
  Mitra: PropTypes.string,
  Gambar: PropTypes.string,
});

const toolsOf = (item) =>
  (item.Tools || '').split(',').map((tool) => tool.trim()).filter(Boolean);

export function FeaturedProject({ item }) {
  const tools = toolsOf(item);

  return (
    <article className="card relative overflow-hidden p-5 sm:p-8 lg:p-10">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-10 select-none font-display text-[9rem] leading-none text-white/[0.04] lg:text-[15rem]"
      >
        01
      </span>

      <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
            <Sparkles size={12} /> Highlight Project
          </p>
          <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-ink/55">
            {item.Tahun} · {item.Tipe} · {item.Mitra || 'Personal Project'}
          </p>
          <h2 className="mt-2 font-display text-4xl uppercase leading-[0.9] sm:text-5xl lg:text-6xl">
            {item.Nama}
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-ink/70 sm:text-base">
            {item.Deskripsi}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {tools.map((tool) => (
              <span key={tool} className="tag">{tool}</span>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to={`/project/${item.id}`} className="pill-dark">
              View Details <ArrowUpRight size={16} />
            </Link>
            {item.Link && (
              <a
                href={item.Link}
                target="_blank"
                rel="noreferrer"
                className="pill-light !px-5 !py-2.5 !text-sm"
              >
                Live Demo <ExternalLink size={14} />
              </a>
            )}
            {item.Github && (
              <a
                href={item.Github}
                target="_blank"
                rel="noreferrer"
                className="pill-light !px-5 !py-2.5 !text-sm"
              >
                <Github size={14} /> GitHub
              </a>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <Link to={`/project/${item.id}`} className="group block">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-panel2 ring-1 ring-white/10">
              <img
                src={item.Gambar || skeleton}
                alt={item.Nama}
                loading="eager"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-mist ring-1 ring-white/20 transition-colors group-hover:bg-primary group-hover:text-white">
                <ArrowUpRight size={18} />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </article>
  );
}

FeaturedProject.propTypes = {
  item: projectPropType.isRequired,
};

export function ShowcaseProject({ item, index }) {
  const tools = toolsOf(item);
  const reverse = index % 2 === 1;

  return (
    <article className="card grid gap-3 p-3 lg:grid-cols-12">
      <Link
        to={`/project/${item.id}`}
        className={`group relative min-h-[240px] overflow-hidden rounded-2xl bg-panel2 ring-1 ring-white/10 lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}
      >
        <img
          src={item.Gambar || skeleton}
          alt={item.Nama}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute bottom-4 left-4 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-mist ring-1 ring-white/20">
          {item.Tipe}
        </span>
      </Link>

      <div className={`flex flex-col justify-between px-3 py-4 lg:col-span-5 lg:px-5 lg:py-6 ${reverse ? 'lg:order-1' : ''}`}>
        <div>
          <div className="flex items-start justify-between gap-4">
            <span className="font-display text-4xl leading-none text-white/15">
              0{index + 1}
            </span>
            <span className="rounded-full bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-ink/55 ring-1 ring-white/10">
              {item.Tahun}
            </span>
          </div>
          <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            {item.Mitra || 'Organization'}
          </p>
          <h3 className="mt-2 font-display text-3xl uppercase leading-[0.95] lg:text-4xl">
            {item.Nama}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-ink/65">{item.Deskripsi}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {tools.map((tool) => (
              <span key={tool} className="tag">{tool}</span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link to={`/project/${item.id}`} className="pill-dark !px-4 !py-2">
            View Detail <ArrowUpRight size={15} />
          </Link>
          {item.Link && (
            <a
              href={item.Link}
              target="_blank"
              rel="noreferrer"
              className="pill-light !px-4 !py-2"
            >
              Live Demo <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

ShowcaseProject.propTypes = {
  item: projectPropType.isRequired,
  index: PropTypes.number.isRequired,
};

export function ProjectListRow({ item, index }) {
  return (
    <Link
      to={`/project/${item.id}`}
      className="card group flex flex-col gap-4 p-5 transition-colors hover:ring-primary/50 sm:flex-row sm:items-center lg:p-6"
    >
      <span className="font-display text-3xl leading-none text-white/15 sm:w-14">
        0{index + 1}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="font-display text-2xl uppercase leading-none transition-colors group-hover:text-accent">
            {item.Nama}
          </h3>
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink/50">
            {item.Tahun} · {item.Mitra || 'Company Project'}
          </span>
        </div>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/60">{item.Deskripsi}</p>
        <p className="mt-3 line-clamp-1 text-[10px] font-bold uppercase tracking-wider text-ink/50">
          {item.Tools}
        </p>
      </div>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-mist ring-1 ring-white/20 transition-colors group-hover:bg-primary group-hover:text-white">
        <ArrowUpRight size={16} />
      </span>
    </Link>
  );
}

ProjectListRow.propTypes = {
  item: projectPropType.isRequired,
  index: PropTypes.number.isRequired,
};

export function CompactProjectCard({ item }) {
  return (
    <Link
      to={`/project/${item.id}`}
      className="card group flex gap-4 p-3 transition-transform hover:-translate-y-0.5"
    >
      <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-2xl bg-panel2 ring-1 ring-white/10 sm:h-28 sm:w-36">
        <img
          src={item.Gambar || skeleton}
          alt={item.Nama}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col py-1 pr-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg uppercase leading-[0.95] transition-colors group-hover:text-accent">
            {item.Nama}
          </h3>
          <ArrowUpRight size={16} className="mt-0.5 shrink-0 text-ink/40 transition-colors group-hover:text-accent" />
        </div>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink/60">{item.Deskripsi}</p>
        <p className="mt-auto pt-2 text-[10px] font-bold uppercase tracking-wider text-ink/50">
          {item.Tipe} · {item.Tahun}
        </p>
      </div>
    </Link>
  );
}

CompactProjectCard.propTypes = {
  item: projectPropType.isRequired,
};
