import { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import zaki from '../assets/me-new-2.jpeg';
import GitHubStats from '../section/GitHubStats';
import Skills from '../section/Skills';
import Achieve from '../section/Achieve';
import Project from '../section/Project';
import Work from '../section/Work';
import Connect from '../section/Connect';

export default function Main() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="w-full">
            <section id="home" className="relative mx-auto max-w-[1400px] px-5 pt-8 sm:pt-12 lg:px-10 lg:pt-14">
                <div className="relative">
                    <span aria-hidden="true" className="ghost-word top-0 text-[18vw] sm:text-[15vw] lg:text-[11rem]">
                        Portfolio
                    </span>

                    <div className="relative z-10 grid grid-cols-1 items-center gap-14 pb-16 pt-14 lg:grid-cols-12 lg:gap-6 lg:pb-24 lg:pt-24">
                        <div className="lg:col-span-7">
                            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-mist ring-1 ring-white/10">
                                <span className="text-base" aria-hidden="true">👋</span>
                                Hi, I&apos;m Zaki Fauzan Rabbani
                            </p>
                            <h1 className="mt-4 font-display text-[3.4rem] uppercase leading-[0.86] sm:text-7xl lg:text-[5.4rem] xl:text-[6.4rem]">
                                Software Engineering,
                                <br />
                                System Integration<span className="text-accent">&</span> AI.
                            </h1>
                            <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink/65 sm:text-base">
                                Information Systems graduate based in Balikpapan, East Borneo. I build and optimize
                                web applications, automation tools, and AI-driven systems that make daily operations
                                simpler.
                            </p>
                            <div className="mt-8 flex flex-wrap items-center gap-3">
                                <a href="#projects" className="pill-dark">
                                    View Projects <ArrowUpRight size={16} />
                                </a>
                                <a href="#contact" className="pill-light !px-5 !py-2.5 !text-sm">
                                    Let&apos;s work together
                                </a>
                            </div>
                            <div className="mt-10 flex items-center gap-5 border-t border-white/10 pt-5">
                                <div>
                                    <p className="font-display text-3xl leading-none">1+</p>
                                    <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink/55">
                                        Years experience
                                    </p>
                                </div>
                                <div className="h-9 w-px bg-white/10" />
                                <div>
                                    <p className="font-display text-3xl leading-none">10+</p>
                                    <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink/55">
                                        Finished projects
                                    </p>
                                </div>
                                <div className="ml-auto hidden items-center gap-2 sm:flex">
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
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="relative mx-auto w-full max-w-[420px] lg:ml-auto">
                                <div className="relative aspect-[4/5]">
                                    <div
                                        aria-hidden="true"
                                        className="absolute inset-0 translate-x-3 translate-y-3 rounded-b-[32px] rounded-t-full border-2 border-primary/70"
                                    />
                                    <div className="relative h-full w-full overflow-hidden rounded-b-[32px] rounded-t-full bg-panel2 ring-1 ring-white/10">
                                        <img
                                            src={zaki}
                                            alt="Zaki Fauzan Rabbani"
                                            className="h-full w-full object-cover object-top"
                                        />
                                    </div>
                                </div>
                                <span className="absolute left-0 top-10 -rotate-6 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white">
                                    Fullstack developer
                                </span>
                                <span className="absolute right-0 top-[42%] rotate-6 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white">
                                    AI &amp; automation
                                </span>
                                <span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute right-0 top-4 z-20 -rotate-6 font-hand text-4xl text-grape sm:text-5xl lg:top-6"
                                >
                                    Zaki Fauzan
                                </span>
                                <div className="relative z-20 mx-auto -mt-8 w-[calc(100%-2rem)] max-w-[280px] rounded-3xl bg-panel p-5 shadow-[0_24px_60px_-25px_rgba(0,0,0,0.85)] ring-1 ring-white/10 sm:absolute sm:-bottom-10 sm:-left-10 sm:mt-0">
                                    <p className="text-sm font-semibold leading-snug">
                                        1+ year building reliable web products, automation &amp; AI tools.
                                    </p>
                                    <a
                                        href="mailto:zakifauzanrabb@gmail.com"
                                        className="mt-3 inline-block break-all text-xs font-semibold underline underline-offset-4"
                                    >
                                        zakifauzanrabb@gmail.com
                                    </a>
                                    <a
                                        href="#contact"
                                        className="absolute -bottom-5 -right-5 flex h-20 w-20 -rotate-6 items-center justify-center rounded-full bg-white text-center text-[10px] font-bold uppercase leading-tight tracking-wider text-mist ring-1 ring-white/20 transition-colors hover:bg-primary hover:text-white"
                                    >
                                        Let&apos;s<br />talk
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <GitHubStats />
            <Work />
            <Skills />
            <Project />
            <Achieve />
            <Connect />
        </div>
    );
}
