import PropTypes from 'prop-types';
import { ArrowUpRight } from 'lucide-react';
import useGitHubStats from '../data/useGitHubStats';
import zaki from '../assets/me-new-2.jpeg';

function Stat({ value, label, align, className }) {
  return (
    <div className={`${align === 'right' ? 'md:text-right' : ''} ${className}`}>
      <p className="font-display text-4xl leading-none sm:text-5xl lg:text-6xl">{value}</p>
      <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink/50 sm:text-[11px]">
        {label}
      </p>
    </div>
  );
}

Stat.propTypes = {
  value: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  align: PropTypes.oneOf(['left', 'right']),
  className: PropTypes.string,
};

Stat.defaultProps = {
  align: 'left',
  className: '',
};

export default function GitHubStats() {
  const { loading, contributions, activeRepos, publicRepos, year } = useGitHubStats();
  const value = (number) =>
    loading ? '…' : number == null ? '—' : number.toLocaleString('en-US');

  return (
    <section id="about" className="mx-auto mt-20 max-w-[1400px] px-5 lg:mt-28 lg:px-10" data-aos="fade-up">
      <div className="card px-6 py-10 sm:px-10 lg:px-14 lg:py-14">
        <div className="flex justify-center">
          <span className="pill-light">About · GitHub</span>
        </div>
        <h2 className="mx-auto mt-6 max-w-3xl text-center font-display text-3xl uppercase leading-[0.95] sm:text-4xl lg:text-5xl">
          Real-World Project, Solutions Through Code <span className="text-accent">&</span> Continuous Learning.
        </h2>

        <div
          className="mt-12 grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_auto_1fr] md:gap-8"
          aria-busy={loading}
        >
          <div className="grid grid-cols-2 gap-6 md:grid-cols-1 md:gap-0 md:divide-y md:divide-white/10">
            <Stat value={value(contributions)} label={`Contributions in ${year}`} />
            <Stat value={value(activeRepos)} label={`Repositories in ${year}`} className="md:pt-8" />
          </div>

          <div className="relative mx-auto flex flex-col items-center">
            <div className="rounded-full bg-accent p-2">
              <div className="h-32 w-32 overflow-hidden rounded-full bg-mist lg:h-40 lg:w-40">
                <img
                  src="https://github.com/zakifauzanr.png?size=400"
                  onError={(event) => {
                    event.currentTarget.src = zaki;
                  }}
                  alt="Zaki Fauzan Rabbani GitHub avatar"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <a
              href="https://github.com/zakifauzanr"
              target="_blank"
              rel="noreferrer"
              className="pill-light mt-4"
            >
              @zakifauzanr <ArrowUpRight size={14} />
            </a>
            <span className="absolute right-1 top-20 hidden rotate-[-8deg] rounded-full bg-primary px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white sm:block lg:top-28">
              Open source
            </span>
          </div>

          <div className="grid grid-cols-2 gap-6 md:grid-cols-1 md:gap-0 md:divide-y md:divide-white/10">
            <Stat value={value(publicRepos)} label="Public repositories" align="right" className="md:pb-8" />
            <Stat value="10+" label="Projects delivered" align="right" className="md:pt-8" />
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3">
          <a
            href="https://github.com/zakifauzanr"
            target="_blank"
            rel="noreferrer"
            className="pill-dark"
          >
            View GitHub profile <ArrowUpRight size={16} />
          </a>
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/50">
            Live GitHub data · {year}
          </p>
        </div>
      </div>
    </section>
  );
}
