import {useId} from 'react';

export default function Logo({size = 'h-11 w-11', animate = false}) {
  const id = useId();
  const stroke = {
    fill: 'none',
    stroke: `url(#${id})`,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    pathLength: 1,
  };

  return (
    <svg viewBox="0 0 100 100" role="img" aria-label="Hussain Khan logo"
      className={`${size} shrink-0 overflow-visible ${
        animate ? '' : 'transition duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-105'
      }`}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#6d4aff" />
          <stop offset="0.55" stopColor="#d946ef" />
          <stop offset="1" stopColor="#ff8a4c" />
        </linearGradient>
      </defs>

      <path {...stroke} strokeWidth="5" className={animate ? 'draw-hex' : ''}
        d="M50 4 L90 27 V73 L50 96 L10 73 V27 Z" />
      <path {...stroke} strokeWidth="7" className={animate ? 'draw-h' : ''}
        d="M36 32 V68 M36 50 H64 M64 32 V68" />
    </svg>
  );
}