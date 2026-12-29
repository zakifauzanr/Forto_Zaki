import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PropTypes from 'prop-types';
import { ArrowLeft, ExternalLink, Github, Calendar, Users, Layers } from 'lucide-react';
import DataProject from '../data/dataProject';
import skeleton from '../assets/Project/skeleton.jpg';
import ProjectCard from '../component/molecul/ProjectCard';
import SectionTitle from '../component/atom/SectionTitle';

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 text-accent">{icon}</span>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/55">{label}</p>
        <p className="mt-0.5 text-sm font-semibold text-ink/80">{value}</p>
      </div>
    </div>
  );
}

InfoRow.propTypes = {
  icon: PropTypes.node.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
};

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const project = DataProject.find((p) => p.id === id);

  if (!project) {
    return (
      <section className="mx-auto flex min-h-[70vh] max-w-[1400px] flex-col items-center justify-center px-5 py-20 text-center lg:px-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/50">
          404<span className="text-accent">|</span>
        </p>
        <h1 className="mt-4 font-display text-4xl uppercase leading-none sm:text-5xl">Project Not Found</h1>
        <p className="mt-4 text-sm text-ink/60">The project you&apos;re looking for could not be found.</p>
        <Link to="/all-project" className="pill-dark mt-8">
          <ArrowLeft size={16} /> Back to Projects
        </Link>
      </section>
    );
  }

  const relatedProjects = DataProject.filter(
    (p) => p.Tipe === project.Tipe && p.id !== project.id
  ).slice(0, 3);
  const imgSrc = project.Gambar || skeleton;
  const tools = project.Tools
    ? project.Tools.split(',').map((tool) => tool.trim()).filter(Boolean)
    : [];

  return (
    <section className="mx-auto min-h-screen max-w-[1200px] px-5 pb-8 pt-6 lg:px-10">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="group flex items-center gap-2 text-sm font-semibold text-ink/55 transition-colors hover:text-ink"
      >
        <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
        Back
      </button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="card mt-6 p-3"
      >
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-panel2 lg:aspect-[21/9]">
          <img src={imgSrc} alt={project.Nama} className="h-full w-full object-cover object-top" />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-mist ring-1 ring-white/10">
              {project.Tipe}
            </span>
            <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-mist ring-1 ring-white/10">
              {project.Tahun}
            </span>
          </div>
        </div>
        <div className="px-4 pb-4 pt-6 lg:px-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/55">
            {project.Mitra || 'Personal Project'}
          </p>
          <h1 className="mt-2 font-display text-3xl uppercase leading-[0.95] sm:text-4xl lg:text-5xl">
            {project.Nama}
          </h1>
        </div>
      </motion.div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="card p-6 lg:p-8">
            <h2 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-ink/55">
              <Layers size={15} className="text-accent" /> Project Description
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/70 lg:text-base">{project.Deskripsi}</p>
          </div>
          <div className="card p-6 lg:p-8">
            <h2 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-ink/55">
              <span className="font-display text-sm text-accent">&lt;/&gt;</span> Tech Stack
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {tools.map((tool, idx) => (
                <span key={idx} className="tag">{tool}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-6">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/55">Project Info</h2>
            <div className="mt-5 space-y-4">
              <InfoRow icon={<Calendar size={15} />} label="Year" value={project.Tahun} />
              <InfoRow icon={<Users size={15} />} label="Partner" value={project.Mitra || 'Personal Project'} />
              <InfoRow icon={<Layers size={15} />} label="Category" value={project.Tipe} />
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/55">Links</h2>
            <div className="mt-5 space-y-3">
              {project.Link ? (
                <a
                  href={project.Link}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-dark w-full"
                >
                  <ExternalLink size={15} /> Live Demo
                </a>
              ) : (
                <span className="flex w-full items-center justify-center gap-2 rounded-full bg-ink/5 px-4 py-2.5 text-sm font-semibold text-ink/35">
                  <ExternalLink size={15} /> Demo Not Available
                </span>
              )}
              {project.Github ? (
                <a
                  href={project.Github}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-light w-full !py-2.5 !text-sm"
                >
                  <Github size={15} /> GitHub Repo
                </a>
              ) : (
                <span className="flex w-full items-center justify-center gap-2 rounded-full bg-ink/5 px-4 py-2.5 text-sm font-semibold text-ink/35">
                  <Github size={15} /> Private Repository
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {relatedProjects.length > 0 && (
        <div className="mt-16">
          <SectionTitle ghost="Related" label="More like this" title="Related Projects" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {relatedProjects.map((item) => (
              <ProjectCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
