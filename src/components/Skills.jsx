import {useState} from 'react';
import {Bot, BrainCircuit, ChevronDown, Cloud, Code, Database, Globe, Layers, Server, ShieldCheck, Workflow} from 'lucide-react';
import {useData} from '../context/DataContext';

const LIMIT = 6; // shuru mein kitne cards dikhane hain

const icons = {
  'Languages': Code,
  'Web & Mobile': Globe,
  'Backend & APIs': Server,
  'Databases': Database,
  'AI / ML': BrainCircuit,
  'AI Frameworks': Workflow,
  'Cloud & DevOps': Cloud,
  'AI Coding Tools': Bot,
  'Cyber Security': ShieldCheck,
};

export default function Skills() {
  const {data} = useData();
  const [all, setAll] = useState(false);
  const shown = all ? data.skills : data.skills.slice(0, LIMIT);

  return (
    <section id="skills" className="py-20 lg:px-16">
      <div className="mb-10 flex items-center gap-3">
        <span className="font-semibold text-pop">02.</span>
        <h2 className="text-3xl font-extrabold">Skills</h2>
        <span className="ml-2 h-px max-w-xs flex-1 bg-slate-300 dark:bg-white/15" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map(s => {
          const Icon = icons[s.group] || Layers;
          const items = s.items.split(',').map(i => i.trim()).filter(Boolean);
          return (
            <article key={s.id}
              className="card group relative overflow-hidden transition duration-300 hover:border-brand/50 hover:shadow-xl hover:shadow-brand/20 motion-safe:hover:-translate-y-1">
              <span aria-hidden="true"
                className="bg-grad absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />

              <div className="mb-5 flex items-center gap-4">
                <span className="rounded-lg bg-brand/10 p-3 text-brand transition-transform duration-300 motion-safe:group-hover:scale-110 dark:text-pop">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold">{s.group}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {items.length} {items.length === 1 ? 'skill' : 'skills'}
                  </p>
                </div>
              </div>

              <ul className="flex flex-wrap gap-2">
                {items.map(i => (
                  <li key={i}
                    className="rounded-md border border-slate-200 px-3 py-1 text-xs font-semibold transition hover:border-brand hover:text-brand dark:border-white/10 dark:hover:border-pop dark:hover:text-pop">
                    {i}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      {data.skills.length > LIMIT && (
        <div className="mt-12 text-center">
          <button type="button" onClick={() => setAll(!all)} aria-expanded={all}
            className="btn inline-flex items-center gap-2">
            {all ? 'Show less' : 'Show more'}
            <ChevronDown size={18} aria-hidden="true"
              className={`transition-transform duration-300 ${all ? 'rotate-180' : ''}`} />
          </button>
        </div>
      )}
    </section>
  );
}