import Logo from './Logo';

const css = `
@media (prefers-reduced-motion: no-preference) {
  .draw-hex, .draw-h { stroke-dasharray: 1; }
  .draw-hex { animation: draw 1.1s ease-in-out .5s both; }
  .draw-h   { animation: show .6s ease 1.5s both; }
  .dot      { animation: dot .7s ease both; }
  .leave    { animation: leave .4s ease-in 2.4s both; }
}
@keyframes draw  { from { stroke-dashoffset: 1; opacity: 0 } 5% { opacity: 1 } to { stroke-dashoffset: 0 } }
@keyframes show  { from { opacity: 0 } to { opacity: 1 } }
@keyframes dot   { 0% { transform: scale(0) } 50% { transform: scale(1); opacity: 1 } 100% { transform: scale(0); opacity: 0 } }
@keyframes leave { to { transform: scale(.2); opacity: 0 } }
`;

export default function Loader() {
  return (
    <div role="status" aria-label="Loading" className="grid min-h-screen place-items-center">
      <style>{css}</style>
      <div className="leave relative grid place-items-center">
        <span aria-hidden="true" className="dot bg-grad absolute h-3 w-3 rounded-full opacity-0" />
        <Logo size="h-28 w-28" animate />
      </div>
    </div>
  );
}