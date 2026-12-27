import {useEffect, useState} from 'react';
import {CircleCheck, Sparkles} from 'lucide-react';

const words = ['Web Apps', 'AI Products','AI/ML Engineer', 'Mobile Apps', 'RAG Systems'];
const features = ['Full-Stack Web Apps', 'AI/Machine Learning Engineer','AI & RAG Solutions', 'Android Apps'];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;600;700&display=swap');
@keyframes heroUp { from { opacity: 0; transform: translateY(20px) } }
@keyframes blink { 50% { opacity: 0 } }
.script { font-family: 'Dancing Script', cursive; }
.line-one { background: linear-gradient(90deg, #ff2d87, #c45ab8, #5b7cff); }
.line-two { background: linear-gradient(90deg, #8b5cf6, #d946ef, #ec4899); }
.line-one, .line-two { -webkit-background-clip: text; background-clip: text; color: transparent; }
@media (prefers-reduced-motion: no-preference) {
  .hero-item { animation: heroUp .6s ease-out both; }
  .cursor { animation: blink 1s step-end infinite; }
}
`;

const delay = ms => ({animationDelay: `${ms}ms`});

// ek lafz type karta hai, rukta hai, mitata hai, phir agla
function useTyping() {
  const [state, setState] = useState({word: 0, length: words[0].length, deleting: false});

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const {word, length, deleting} = state;
    const full = length === words[word].length;
    const wait = !deleting && full ? 1800 : deleting ? 45 : 90;

    const timer = setTimeout(() => {
      if (!deleting && full) setState({word, length, deleting: true});
      else if (deleting && length === 0) setState({word: (word + 1) % words.length, length: 0, deleting: false});
      else setState({word, length: length + (deleting ? -1 : 1), deleting});
    }, wait);

    return () => clearTimeout(timer);
  }, [state]);

  return words[state.word].slice(0, state.length);
}

export default function Hero() {
  const typed = useTyping();

  return (
    <section className="flex min-h-[85vh] flex-col items-start justify-center py-16 lg:px-16">
      <style>{css}</style>

      <p className="hero-item script mb-6 inline-flex items-center gap-2 rounded-full bg-blue-500/15 px-5 py-2 text-base font-semibold text-blue-600 dark:text-blue-300">
        <Sparkles size={18} aria-hidden="true" /> Available for New Projects
      </p>

      <h1 className="hero-item script text-5xl uppercase leading-tight tracking-wider sm:text-6xl lg:text-7xl" style={delay(100)}>
        <span className="line-one inline-block pr-3">Hussain Khan</span>
        <span className="sr-only">. I build web apps, AI products, AI Engineer, mobile apps and RAG systems.</span>
        <span aria-hidden="true" className="block min-h-[1.3em]">
          <span className="line-two inline-block pr-2">I Build {typed}</span>
          <span className="cursor font-light text-fuchsia-500">|</span>
        </span>
      </h1>

      <p className="hero-item mt-6 max-w-2xl font-serif text-lg font-bold italic leading-relaxed text-slate-700 dark:text-slate-300 sm:text-xl" style={delay(200)}>
        I create fast, responsive web applications, Android apps and LLM-powered products.
        Let’s start building your next project today.
      </p>

      <ul className="hero-item script mt-6 grid gap-4 text-lg sm:grid-cols-2 sm:gap-x-16" style={delay(300)}>
        {features.map(f => (
          <li key={f} className="flex items-center gap-4">
            <CircleCheck size={18} className="text-blue-500" aria-hidden="true" /> {f}
          </li>
        ))}
      </ul>

      <div className="hero-item script mt-10 flex flex-wrap gap-4 text-lg" style={delay(400)}>
        <a href="#contact"
          className="rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 px-10 py-4 font-bold text-white shadow-lg shadow-purple-500/30 transition hover:-translate-y-1">
          Get Started
        </a>
        <a href="#projects"
          className="rounded-xl border border-slate-200 bg-white px-10 py-4 font-semibold text-slate-700 shadow-sm transition hover:-translate-y-1 hover:border-purple-400 dark:border-white/15 dark:bg-panel dark:text-slate-200">
          View My Work
        </a>
      </div>
    </section>
  );
}