import {useEffect, useRef, useState} from 'react';
import {ArrowUpRight, ChevronDown, Folder, Github} from 'lucide-react';
import {useData} from '../context/DataContext';

const LIMIT = 3; // shuru mein kitne cards dikhane hain
const GITHUB = 'https://github.com/hussainkhan0909';

// card screen par aate hi fade-up hota hai
function Reveal({delay, children}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, {threshold: 0.15});
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} style={{transitionDelay: `${delay}ms`}}
      className={`h-full motion-safe:transition-all motion-safe:duration-700 ${
        visible ? 'translate-y-0 opacity-100' : 'motion-safe:translate-y-10 motion-safe:opacity-0'
      }`}>
      {children}
    </div>
  );
}

function ProjectCard({project, number}) {
  const hasLink = /^https?:\/\//.test(project.link);
  const isGithub = hasLink && project.link.includes('github.com');
  const repo = isGithub ? project.link : GITHUB;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md transition duration-300 hover:border-brand/50 hover:shadow-2xl hover:shadow-brand/20 motion-safe:hover:-translate-y-2 dark:border-white/10 dark:bg-panel">
      {/* project picture */}
      <div className="relative aspect-video overflow-hidden">
        {project.image ? (
          <img src={project.image} alt={`${project.title} screenshot`} loading="lazy"
            className="h-full w-full object-cover transition duration-500 motion-safe:group-hover:scale-110" />
        ) : (
          <div className="bg-grad grid h-full w-full place-items-center opacity-80">
            <Folder size={56} strokeWidth={1} className="text-white" aria-hidden="true" />
          </div>
        )}
        <span aria-hidden="true"
          className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 font-mono text-xs font-semibold text-white backdrop-blur">
          {String(number).padStart(2, '0')}
        </span>
        <a href={repo} target="_blank" rel="noreferrer"
          aria-label={`${project.title} on GitHub`} title="Open GitHub"
          className="absolute right-3 top-3 rounded-full bg-ink/80 p-2.5 text-white backdrop-blur transition hover:bg-brand motion-safe:hover:scale-110">
          <Github size={18} aria-hidden="true" />
        </a>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold transition-colors group-hover:text-brand dark:group-hover:text-pop">
          {project.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed">{project.desc}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {(project.tech || '').split(',').filter(Boolean).map(t => (
            <li key={t} className="rounded-full border border-brand/20 bg-brand/10 px-3 py-1 font-mono text-xs">
              {t.trim()}
            </li>
          ))}
        </ul>

        {hasLink && !isGithub && (
          <a href={project.link} target="_blank" rel="noreferrer"
            className="mt-5 flex items-center gap-2 border-t border-slate-200 pt-4 text-sm font-semibold hover:text-brand dark:border-white/10 dark:hover:text-pop">
            View project
            <ArrowUpRight size={16} aria-hidden="true" className="ml-auto" />
          </a>
        )}
      </div>
    </article>
  );
}

export default function OtherProjects() {
  const {data} = useData();
  const [all, setAll] = useState(false);
  const list = data.projects.filter(p => !data.featured.some(f => f.title === p.title));
  const shown = all ? list : list.slice(0, LIMIT);

  if (list.length === 0) return null;

  return (
    <div className="pt-12">
      <div className="mb-10">
        <div className="flex items-center gap-3">
          <span className="font-mono text-pop">05.</span>
          <h2 className="text-2xl font-extrabold sm:text-3xl">Other noteworthy projects</h2>
          <span className="ml-2 hidden h-px max-w-xs flex-1 bg-slate-300 dark:bg-white/15 sm:block" />
          <a href={GITHUB} target="_blank" rel="noreferrer"
            className="ml-auto hidden items-center gap-2 font-mono text-sm text-brand hover:underline dark:text-pop md:flex">
            <Github size={16} aria-hidden="true" /> View my GitHub
          </a>
        </div>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
          More things I’ve built across web, mobile and AI.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 120}>
            <ProjectCard project={p} number={i + 1} />
          </Reveal>
        ))}
      </div>

      {list.length > LIMIT && (
        <div className="mt-14 text-center">
          <button type="button" onClick={() => setAll(!all)} aria-expanded={all}
            className="btn inline-flex items-center gap-2">
            {all ? 'Show less' : `Show more (${list.length - LIMIT})`}
            <ChevronDown size={18} aria-hidden="true"
              className={`transition-transform duration-300 ${all ? 'rotate-180' : ''}`} />
          </button>
        </div>
      )}
    </div>
  );
}