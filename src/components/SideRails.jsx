import Social from './Social';
const line=<span className="h-24 w-px bg-slate-400"/>;
export default function SideRails(){
  return (<div className="hidden xl:block">
    <div className="fixed bottom-0 left-10 flex flex-col items-center gap-6">
      <Social className="flex flex-col items-center gap-6"/>{line}
    </div>
    <div className="fixed bottom-0 right-10 flex flex-col items-center gap-6 text-sm">
      <a href="mailto:hk83300730@gmail.com" className="tracking-wider [writing-mode:vertical-rl] hover:text-brand">hk83300730@gmail.com</a>{line}
    </div>
  </div>);
}
