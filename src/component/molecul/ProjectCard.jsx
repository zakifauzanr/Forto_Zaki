import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import skeleton from '../../assets/Project/skeleton.jpg';

export default function ProjectCard({ item, eager = false }) {
  return (
    <Link
      to={`/project/${item.id}`}
      className="card group flex h-full flex-col p-3 transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-panel2">
        <img
          src={item.Gambar || skeleton}
          alt={item.Nama}
          loading={eager ? 'eager' : 'lazy'}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-mist ring-1 ring-white/10">
          {item.Tipe || 'Project'}
        </span>
        <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-mist ring-1 ring-white/10 transition-colors group-hover:bg-primary group-hover:text-white">
          <ArrowUpRight size={16} />
        </span>
      </div>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg uppercase leading-[0.95] sm:text-xl">{item.Nama}</h3>
          <span className="shrink-0 text-[11px] font-bold text-ink/55">{item.Tahun}</span>
        </div>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/60">{item.Deskripsi}</p>
        <p className="mt-auto line-clamp-1 pt-4 text-[11px] font-bold uppercase tracking-wider text-ink/55">
          {item.Mitra || 'Personal Project'} · {item.Tools}
        </p>
      </div>
    </Link>
  );
}

ProjectCard.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.string.isRequired,
    Nama: PropTypes.string.isRequired,
    Deskripsi: PropTypes.string,
    Tools: PropTypes.string,
    Tipe: PropTypes.string,
    Tahun: PropTypes.string,
    Mitra: PropTypes.string,
    Gambar: PropTypes.string,
  }).isRequired,
  eager: PropTypes.bool,
};
