import {useEffect, useRef, useState} from 'react';
import {Github, Sparkles} from 'lucide-react';

export default function FeaturedProject({title, desc, tech, image, reverse}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, {threshold: 0.2});
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const slide = hidden =>
    `motion-safe:transition-all motion-safe:duration-1000 ${
      visible ? 'translate-x-0 opacity-100' : `motion-safe:opacity-0 ${hidden}`
    }`;
  const fromLeft = 'motion-safe:-translate-x-16';
  const fromRight = 'motion-safe:translate-x-16';

  return (
    <article ref={ref}
      className="group relative mb-20 overflow-hidden rounded-2xl md:grid md:grid-cols-12 md:items-center md:overflow-visible">
      <div className={`absolute inset-0 md:relative md:row-start-1 ${reverse ? 'md:col-start-6 md:col-end-13' : 'md:col-start-1 md:col-end-8'} ${slide(reverse ? fromRight : fromLeft)}`}>
        <div aria-hidden="true"
          className="bg-grad absolute -inset-1 hidden rounded-2xl opacity-0 blur-lg transition duration-500 group-hover:opacity-50 md:block" />
        <div className="relative h-full overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
          <img src={image} alt={`${title} banner`} loading="lazy"
            className="h-full w-full object-cover opacity-15 transition duration-700 motion-safe:group-hover:scale-105 md:aspect-[3/2] md:opacity-100" />
        </div>
      </div>

      <div className={`relative z-10 p-6 md:row-start-1 md:p-0 ${reverse ? 'md:col-start-1 md:col-end-7' : 'md:col-start-7 md:col-end-13 md:text-right'} ${slide(reverse ? fromLeft : fromRight)}`}>
        <p className={`flex items-center gap-2 font-mono text-sm text-pop ${reverse ? '' : 'md:justify-end'}`}>
          <Sparkles size={16} aria-hidden="true" /> Featured Project
        </p>
        <h3 className="mt-2 text-2xl font-extrabold transition-colors group-hover:text-brand dark:group-hover:text-pop lg:text-3xl">
          {title}
        </h3>

        <p className="my-5 leading-relaxed md:rounded-xl md:border md:border-slate-200 md:bg-white/95 md:p-6 md:shadow-2xl md:backdrop-blur dark:md:border-white/10 dark:md:bg-panel/95">
          {desc}
        </p>

        <ul className={`flex flex-wrap gap-2 ${reverse ? '' : 'md:justify-end'}`}>
          {tech.map(t => (
            <li key={t}
              className="rounded-full border border-brand/20 bg-brand/10 px-3 py-1 font-mono text-xs transition hover:border-brand motion-safe:hover:-translate-y-0.5">
              {t}
            </li>
          ))}
        </ul>

        <a href="https://github.com/hussainkhan0909" target="_blank" rel="noreferrer"
          className="btn mt-6 inline-flex items-center gap-2 text-sm">
          <Github size={18} aria-hidden="true" /> My GitHub profile
        </a>
      </div>
    </article>
  );
}