import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";

const links = [
  { label: "Home", to: "/#home" },
  { label: "Experience", to: "/#work" },
  { label: "Skills", to: "/#skills" },
  { label: "Projects", to: "/#projects" },
  { label: "Contact", to: "/#contact" },
];

const socials = [
  { label: "GitHub", href: "https://github.com/zakifauzanr", icon: faGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/zaki-fauzan-rabbani/", icon: faLinkedin },
];

export default function Navbars() {
  const [openNav, setOpenNav] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpenNav(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpenNav(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleNav = (event, to) => {
    setOpenNav(false);
    if (location.pathname !== "/") return;
    event.preventDefault();
    const id = to.split("#")[1];
    if (id) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState(null, "", to);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", "/");
    }
  };

  const renderLinks = (mobile = false) =>
    links.map((link) => (
      <Link
        key={link.label}
        to={link.to}
        onClick={(event) => handleNav(event, link.to)}
        className={
          mobile
            ? "flex items-center justify-between border-b border-white/10 py-3 font-display text-2xl uppercase"
            : "text-sm font-semibold text-ink/70 transition-colors hover:text-ink"
        }
      >
        {link.label}
        {mobile && <ArrowUpRight size={18} className="text-ink/50" />}
      </Link>
    ));

  const renderSocials = () =>
    socials.map((social) => (
      <a
        key={social.label}
        href={social.href}
        target="_blank"
        rel="noreferrer"
        aria-label={social.label}
        className="icon-circle"
      >
        <FontAwesomeIcon icon={social.icon} className="text-sm" />
      </a>
    ));

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-mist">
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-10">
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {renderLinks()}
        </nav>

        <Link
          to="/"
          onClick={(event) => handleNav(event, "/")}
          className="justify-self-start font-display text-2xl uppercase tracking-wide lg:justify-self-center"
          aria-label="ZFR home"
        >
          ZFR<span className="text-accent">.</span>
        </Link>

        <div className="flex items-center justify-end gap-2">
          <div className="hidden items-center gap-2 sm:flex">{renderSocials()}</div>
          <a
            href="mailto:zakifauzanrabb@gmail.com"
            className="pill-dark hidden !px-4 !py-2 lg:inline-flex"
          >
            Hire Me! <ArrowUpRight size={15} />
          </a>
          <button
            type="button"
            onClick={() => setOpenNav((value) => !value)}
            className="icon-circle lg:hidden"
            aria-label={openNav ? "Close menu" : "Open menu"}
            aria-expanded={openNav}
            aria-controls="mobile-menu"
          >
            {openNav ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {openNav && (
        <div id="mobile-menu" className="border-t border-white/10 bg-mist px-5 pb-6 pt-2 lg:hidden">
          <nav aria-label="Mobile navigation">{renderLinks(true)}</nav>
          <div className="mt-5 flex items-center gap-2">
            {renderSocials()}
            <a href="mailto:zakifauzanrabb@gmail.com" className="pill-dark ml-auto">
              Hire Me! <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
