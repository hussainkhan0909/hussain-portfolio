import FeaturedProject from './FeaturedProject';
import OtherProjects from './OtherProjects';
import {useData} from '../context/DataContext';
import hezon from '../assets/hezon.jpg';
import rag from '../assets/rag.jpg';

const local = {hezon, rag};

export default function Projects() {
  const {data} = useData();

  return (
    <section id="projects" className="py-20 lg:px-16">
      <div className="mb-10 flex items-center gap-3">
        <span className="font-mono text-pop">04.</span>
        <h2 className="text-2xl font-extrabold sm:text-3xl">Some things I’ve built</h2>
        <span className="ml-2 hidden h-px max-w-xs flex-1 bg-slate-300 dark:bg-white/15 sm:block" />
      </div>

      {data.featured.map((p, i) => (
        <FeaturedProject
          key={p.id}
          title={p.title}
          desc={p.desc}
          tech={(p.tech || '').split(',').map(t => t.trim()).filter(Boolean)}
          image={local[p.image] || p.image || hezon}
          reverse={i % 2 === 1}
        />
      ))}

      <OtherProjects />
    </section>
  );
}