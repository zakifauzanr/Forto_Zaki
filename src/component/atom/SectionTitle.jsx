import PropTypes from 'prop-types';

export default function SectionTitle({ ghost, label, title, description, action }) {
  return (
    <div className="relative mb-8 overflow-hidden pt-12 sm:pt-16 lg:mb-10 lg:pt-20">
      {ghost && (
        <span aria-hidden="true" className="ghost-word text-[19vw] lg:text-[9rem]">
          {ghost}
        </span>
      )}
      <div className="relative flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          {label && (
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-ink/55">
              {label}<span className="text-accent">|</span>
            </p>
          )}
          <h2 className="font-display text-3xl uppercase leading-[0.95] sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          {description && (
            <p className="mt-3 text-sm leading-relaxed text-ink/60">{description}</p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </div>
  );
}

SectionTitle.propTypes = {
  ghost: PropTypes.string,
  label: PropTypes.string,
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  action: PropTypes.node,
};
