import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';

export default function Footers() {
    return (
        <footer className="mx-auto mt-24 max-w-[1400px] px-5 pb-8 lg:px-10">
            <div className="flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <p className="font-display text-2xl uppercase leading-none">ZFR<span className="text-accent">.</span></p>
                    <p className="mt-2 text-xs text-ink/50">
                        © {new Date().getFullYear()} Zaki Fauzan Rabbani. All rights reserved.
                    </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <a
                        href="https://github.com/zakifauzanr"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                        className="icon-circle"
                    >
                        <FontAwesomeIcon icon={faGithub} className="text-sm" />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/zaki-fauzan-rabbani/"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LinkedIn"
                        className="icon-circle"
                    >
                        <FontAwesomeIcon icon={faLinkedin} className="text-sm" />
                    </a>
                    <a href="mailto:zakifauzanrabb@gmail.com" aria-label="Email" className="icon-circle">
                        <FontAwesomeIcon icon={faEnvelope} className="text-sm" />
                    </a>
                    <button
                        type="button"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="pill-light ml-1"
                    >
                        Back to top
                    </button>
                </div>
            </div>
        </footer>
    );
}
