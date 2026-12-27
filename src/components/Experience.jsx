import {useState} from 'react';
import {useData} from '../context/DataContext';

const css = `
@keyframes expIn { from { opacity: 0; transform: translateY(10px) } }
@media (prefers-reduced-motion: no-preference) { .exp-in { animation: expIn .35s ease-out both; } }
`;

export default function Experience() {
  const {data} = useData();
  const [selected, setSelected] = useState(0);
  const jobs = data.experience;
  const index = Math.min(selected, Math.max(jobs.length - 1, 0));
  const job = jobs[index];

  if (!job) return null;

  return (
    <section id="experience" className="py-20 lg:px-16">
      <style>{css}</style>

      <div className="mb-10 flex items-center gap-3">
        <span className="font-mono text-pop">03.</span>
        <h2 className="whitespace-nowrap text-2xl font-extrabold sm:text-3xl">Where I’ve Worked</h2>
        <span className="ml-2 h-px max-w-xs flex-1 bg-slate-300 dark:bg-white/15" />
      </div>

      <div className="flex min-h-[20rem] max-w-3xl flex-col gap-6 md:flex-row md:gap-8">
        {/* company tabs: mobile par side mein, bari screen par upar neeche */}
        <div className="overflow-x-auto md:overflow-visible">
          <div className="relative flex w-max border-b-2 border-slate-200 dark:border-white/10 md:w-48 md:flex-col md:border-b-0 md:border-l-2">
            {jobs.map((j, i) => (
              <button key={j.id} type="button" onClick={() => setSelected(i)} aria-pressed={i === index}
                title={j.place}
                className={`h-11 w-40 truncate px-4 text-center font-mono text-xs transition md:w-full md:text-left ${
                  i === index
                    ? 'bg-brand/10 text-brand dark:text-pop'
                    : 'text-slate-500 hover:bg-brand/5 hover:text-brand dark:text-slate-400 dark:hover:text-pop'
                }`}>
                {j.place.split(',')[0]}
              </button>
            ))}
            <span aria-hidden="true" style={{'--i': index}}
              className="bg-grad absolute -bottom-0.5 left-0 h-0.5 w-40 translate-x-[calc(var(--i)*100%)] transition-transform duration-300 md:-left-0.5 md:bottom-auto md:top-0 md:h-11 md:w-0.5 md:translate-x-0 md:translate-y-[calc(var(--i)*100%)]" />
          </div>
        </div>

        <div key={job.id} className="exp-in flex-1">
          <h3 className="text-lg font-semibold sm:text-xl">
            {job.role} <span className="text-brand dark:text-pop">@ {job.place}</span>
          </h3>
          <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">{job.date}</p>

          <ul className="mt-6 space-y-3">
            {job.points.split('\n').filter(Boolean).map(point => (
              <li key={point} className="flex gap-3 leading-relaxed">
                <span className="text-pop" aria-hidden="true">▸</span>{point}
              </li>
            ))}
          </ul>

          <ul className="mt-6 flex flex-wrap gap-2">
            {job.tech.split(',').filter(Boolean).map(t => (
              <li key={t} className="rounded-full bg-brand/10 px-3 py-1 font-mono text-xs">{t.trim()}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}