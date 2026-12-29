import zaki from '../assets/me-new-2.jpeg';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import SectionTitle from '../component/atom/SectionTitle';

export default function Connect() {
    return (
        <section id="contact" className="mx-auto mt-16 max-w-[1400px] px-5 lg:mt-24 lg:px-10" data-aos="fade-up">
            <SectionTitle ghost="Contact" label="Get in touch" title="Connect & Collaborate" />

            <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
                <div className="card flex flex-col gap-6 p-6 lg:p-8">
                    <div className="flex items-center gap-5">
                        <img
                            src={zaki}
                            alt="Zaki Fauzan Rabbani"
                            className="h-20 w-20 rounded-full object-cover ring-4 ring-mist"
                        />
                        <div>
                            <h3 className="font-display text-2xl uppercase leading-none">Zaki Fauzan Rabbani</h3>
                            <p className="mt-2 text-sm text-ink/60">Fullstack Developer · Balikpapan, Indonesia</p>
                        </div>
                    </div>
                    <p className="text-sm leading-relaxed text-ink/65">
                        Fullstack Developer, Frontend Developer, and organization enthusiast. Open to collaboration,
                        freelance projects, and conversations around web technology.
                    </p>
                    <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                        <a
                            href="https://www.linkedin.com/in/zaki-fauzan-rabbani/"
                            target="_blank"
                            rel="noreferrer"
                            className="pill-dark"
                        >
                            <FontAwesomeIcon icon={faLinkedin} /> Connect on LinkedIn
                        </a>
                        <span className="text-xs font-semibold text-ink/50">
                            1,832 followers · 500+ connections
                        </span>
                    </div>
                </div>

                <div className="flex flex-col justify-between rounded-3xl bg-primary p-6 text-white lg:p-8">
                    <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white">
                            Let&apos;s work together<span>|</span>
                        </p>
                        <h3 className="mt-5 font-display text-4xl uppercase leading-[0.9] lg:text-5xl">
                            Have a project in mind?
                        </h3>
                        <p className="mt-4 max-w-md text-sm leading-relaxed text-white">
                            I&apos;m always open to discussing product design work or partnership opportunities.
                            Whether you have a question or just want to say hi, I&apos;ll try my best to get back to
                            you.
                        </p>
                    </div>
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <a
                            href="mailto:zakifauzanrabb@gmail.com"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-mist transition-colors hover:bg-mist hover:text-white"
                        >
                            <FontAwesomeIcon icon={faEnvelope} /> Send an Email
                        </a>
                        <span className="text-xs font-semibold text-white">zakifauzanrabb@gmail.com</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
