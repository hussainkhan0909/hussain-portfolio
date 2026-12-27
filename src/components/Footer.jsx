import {useEffect, useState} from 'react';
import {GitFork, Star} from 'lucide-react';
import Social from './Social';

// apni portfolio repo ka naam yahan likhein, jaise 'hussainkhan0909/portfolio'
const REPO = '';

export default function Footer() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (!REPO) return;
    fetch(`https://api.github.com/repos/${REPO}`)
      .then(r => (r.ok ? r.json() : null))
      .then(setStats)
      .catch(() => {});
  }, []);

  return (
    <footer className="px-5 py-6 text-center font-mono text-xs text-slate-600 dark:text-slate-400">
      <Social className="mb-6 flex justify-center gap-10 xl:hidden" />

      <a href={REPO ? `https://github.com/${REPO}` : 'https://github.com/hussainkhan0909'}
        target="_blank" rel="noreferrer" className="transition hover:text-brand dark:hover:text-pop">
        <p>Designed &amp; Built by Hussain Khan</p>

        {stats && (
          <p className="mt-2 flex justify-center gap-4">
            <span className="flex items-center gap-1">
              <Star size={14} aria-label="Stars" />{stats.stargazers_count}
            </span>
            <span className="flex items-center gap-1">
              <GitFork size={14} aria-label="Forks" />{stats.forks_count}
            </span>
          </p>
        )}
      </a>
    </footer>
  );
}