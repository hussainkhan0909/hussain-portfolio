import {useEffect, useRef, useState} from 'react';
import {Award, Building2, Calendar, GraduationCap} from 'lucide-react';
import {useData} from '../context/DataContext';

export default function Education() {
  const {data} = useData();
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, {threshold: 0.1});
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const groups = [
    {title: 'Education', Icon: GraduationCap, items: data.education},
    {title: 'Certifications', Icon: Award, items: data.certifications},
  ];

  return (
    <section id="education" ref={ref} className="py-20 lg:px-16">
      <div className="mb-10 flex items-center gap-3">
        <span className="font-mono text-pop">06.</span>
        <h2 className="text-2xl font-extrabold sm:text-3xl">Education and certifications</h2>
        <span className="ml-2 hidden h-px max-w-xs flex-1 bg-slate-300 dark:bg-white/15 sm:block" />
      </div>

      <div className="grid items-start gap-6 md:grid-cols-2">
        {groups.map(({title, Icon, items}, g) => (
          <article key={title} style={{transitionDelay: `${g * 150}ms`}}
            className={`card relative overflow-hidden shadow-lg motion-safe:transition-all motion-safe:duration-700 ${
              visible ? 'translate-y-0 opacity-100' : 'motion-safe:translate-y-10 motion-safe:opacity-0'
            }`}>
            <span aria-hidden="true" className="bg-grad absolute inset-x-0 top-0 h-1" />

            <div className="mb-6 flex items-center gap-4">
              <span className="rounded-xl bg-brand/10 p-3 text-brand dark:text-pop">
                <Icon size={24} aria-hidden="true" />
              </span>
              <h3 className="text-xl font-semibold">{title}</h3>
              <span className="ml-auto rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold">
                {items.length}
              </span>
            </div>

            <ol className="ml-1.5 space-y-3 border-l-2 border-slate-200 dark:border-white/10">
              {items.map(item => (
                <li key={item.id} className="group relative pl-6">
                  <span aria-hidden="true"
                    className="bg-grad absolute -left-[7px] top-5 h-3 w-3 rounded-full ring-4 ring-white transition-transform group-hover:scale-125 dark:ring-panel" />

                  <div className="rounded-xl border border-slate-200 p-4 transition duration-300 group-hover:border-brand/50 group-hover:bg-brand/5 motion-safe:group-hover:translate-x-1 dark:border-white/10">
                    <h4 className="font-semibold leading-snug text-slate-900 dark:text-white">{item.name}</h4>

                    <p className="mt-2 flex items-center gap-2 text-sm">
                      <Building2 size={14} className="shrink-0 text-slate-400" aria-hidden="true" />
                      {item.from}
                    </p>

                    {item.date && (
                      <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-pop/40 px-3 py-1 text-xs font-semibold text-pop">
                        <Calendar size={12} aria-hidden="true" /> {item.date}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </section>
  );
}