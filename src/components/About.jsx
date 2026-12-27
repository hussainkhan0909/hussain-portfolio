import {useData} from '../context/DataContext';
import {BrainCircuit, Globe, MapPin, Smartphone} from 'lucide-react';
import photo from '../assets/outdoor.jpg';

const tech = ['JavaScript (ES6+)', 'TypeScript', 'React', 'React Native', 'Node.js', 'Python'];

const stats = [
  ['4', 'Years of hands-on development'],
  ['2022', 'Building software since'],
];

const services = [
  {Icon: Globe, title: 'Web apps', text: 'Full-stack apps with APIs and databases.'},
  {Icon: Smartphone, title: 'Mobile apps', text: 'Android apps with React Native.'},
  {Icon: BrainCircuit, title: 'AI solutions', text: 'Chatbots, AI agents and RAG systems.'},
];

export default function About() {
  const {data} = useData();
  return (
    <section id="about" className="py-20 lg:px-16">
      <div className="mb-10 flex items-center gap-3">
        <span className="font-semibold text-pop">01.</span>
        <h2 className="whitespace-nowrap text-3xl font-extrabold">About me</h2>
        <span className="ml-2 h-px max-w-xs flex-1 bg-slate-300 dark:bg-white/15" />
      </div>

      <div className="grid items-start gap-14 md:grid-cols-[3fr_2fr]">
        <div className="space-y-4 leading-relaxed">
          <p>
            Hello! My name is Hussain and I enjoy building things for the web and mobile. I have
            hands-on experience across freelance, personal and professional projects.
          </p>
          <p>
            Today I work as a freelance{' '}
            <span className="font-semibold text-brand dark:text-pop">full-stack and mobile developer</span>,
            and in 2026 I completed an internship at{' '}
            <span className="font-semibold text-brand dark:text-pop">Aptura Tech Solutions</span>.
          </p>

          <div className="grid grid-cols-2 gap-4 py-3">
            {stats.map(([value, label]) => (
              <div key={label} className="border-l-2 border-pop pl-4">
                <p className="font-head text-3xl font-extrabold text-slate-900 dark:text-white">{value}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
              </div>
            ))}
          </div>

          <p>Here are a few technologies I work with:</p>
          <ul className="flex flex-wrap gap-2">
            {tech.map(t => (
              <li key={t}
                className="rounded-full border border-brand/20 bg-brand/10 px-3 py-1 font-mono text-xs transition hover:border-brand motion-safe:hover:-translate-y-0.5">
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="group relative mx-auto w-full max-w-xs">
          <div aria-hidden="true"
            className="bg-grad absolute inset-0 translate-x-4 translate-y-4 rounded-2xl transition duration-300 group-hover:translate-x-2 group-hover:translate-y-2" />
          <div className="relative overflow-hidden rounded-2xl">
            <img src={data.profile.photo || photo} alt="Hussain Khan" loading="lazy"
              className="aspect-[4/5] w-full object-cover object-top transition duration-500 motion-safe:group-hover:scale-105" />
            <p className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-ink/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
              <MapPin size={14} className="text-pop" aria-hidden="true" /> Malakand, KPK
            </p>
          </div>
        </div>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-3">
        {services.map(({Icon, title, text}) => (
          <article key={title}
            className="card transition duration-300 hover:border-brand/50 hover:shadow-xl hover:shadow-brand/20 motion-safe:hover:-translate-y-1">
            <Icon size={28} strokeWidth={1.5} className="text-pop" aria-hidden="true" />
            <h3 className="mt-4 font-semibold">{title}</h3>
            <p className="mt-1 text-sm">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}