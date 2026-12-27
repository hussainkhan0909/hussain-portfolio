import {Monitor, Moon, Sun} from 'lucide-react';
import {useTheme} from '../context/ThemeContext';

const modes = {
  light: {Icon: Sun, next: 'dark'},
  dark: {Icon: Moon, next: 'system'},
  system: {Icon: Monitor, next: 'light'},
};

export default function ThemeToggle() {
  const {theme, setTheme} = useTheme();
  const current = modes[theme] ? theme : 'system';
  const {Icon, next} = modes[current];
  const label = `Theme: ${current}. Switch to ${next}`;

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      title={label}
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition hover:border-brand hover:text-brand active:scale-95 dark:border-white/15 dark:bg-panel dark:text-slate-200 dark:hover:border-pop dark:hover:text-pop"
    >
      <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}