import {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {Briefcase, Code, FolderOpen, Mail, Menu, User, X} from 'lucide-react';
import {downloadResume} from '../resume';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

const links = [
  {name: 'About', Icon: User},
  {name: 'Skills', Icon: Code},
  {name: 'Experience', Icon: Briefcase},
  {name: 'Projects', Icon: FolderOpen},
  {name: 'Contact', Icon: Mail},
];

// offset shadow wala button
const resumeStyle =
  'items-center justify-center rounded-md border border-brand px-5 py-2.5 font-mono text-sm font-semibold text-brand ' +
  'shadow-[3px_3px_0_0_#6d4aff] transition-all duration-200 hover:bg-brand/10 ' +
  'hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#6d4aff] ' +
  'active:translate-x-0.5 active:translate-y-0.5 active:shadow-none ' +
  'dark:border-pop dark:text-pop dark:shadow-[3px_3px_0_0_#ff8a4c] dark:hover:bg-pop/10 dark:hover:shadow-[5px_5px_0_0_#ff8a4c]';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => {
      let current = '';
      links.forEach(({name}) => {
        const el = document.getElementById(name.toLowerCase());
        if (el && el.getBoundingClientRect().top <= 160) current = name;
      });
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 5;
      if (atBottom && document.getElementById('contact')) current = 'Contact';
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const items = links.map(({name, Icon}) => (
    <a key={name} href={`/#${name.toLowerCase()}`} onClick={close}
      aria-current={active === name ? 'true' : undefined}
      className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
        active === name
          ? 'border-brand/20 bg-brand/10 text-brand shadow-sm dark:text-pop'
          : 'border-transparent text-slate-600 hover:bg-brand/5 hover:text-brand dark:text-slate-300 dark:hover:text-pop'
      }`}>
      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
      {name}
    </a>
  ));

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-ink/80">
      <nav className="flex items-center justify-between gap-4 px-5 py-3 md:px-10">
        <Link to="/" onClick={close} aria-label="Home" className="flex items-center gap-3">
          <Logo />
        </Link>

        <div className="hidden items-center gap-1 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-lg shadow-slate-200/60 dark:border-white/10 dark:bg-panel dark:shadow-none xl:flex">
          {items}
        </div>

        <div className="flex items-center gap-4">
          <a href="#resume" onClick={downloadResume} className={`hidden sm:flex ${resumeStyle}`}>
            Resume
          </a>
          <ThemeToggle />
          <button type="button" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}
            className="p-2 text-brand dark:text-pop xl:hidden">
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="absolute inset-x-0 top-full flex flex-col gap-2 border-b border-slate-200 bg-white p-4 shadow-xl dark:border-white/10 dark:bg-panel xl:hidden">
          {items}
          <a href="#resume" onClick={e => { close(); downloadResume(e); }}
            className={`mt-2 flex sm:hidden ${resumeStyle}`}>
            Resume
          </a>
        </div>
      )}
    </header>
  );
}