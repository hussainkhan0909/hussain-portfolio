import fs from 'node:fs';
const edit=(f,fn)=>{const s=fs.readFileSync(f,'utf8');const n=fn(s);fs.writeFileSync(f,n);console.log(n===s?'NOT CHANGED: '+f:'updated: '+f)};
edit('src/components/Navbar.jsx',s=>s.includes('downloadResume')?s:"import {downloadResume} from '../resume';\n"+s.replaceAll('href="/Hussain_Khan_CV.pdf" download','href="#resume" onClickCapture={downloadResume}'));
edit('src/components/About.jsx',s=>s.includes('useData')?s:"import {useData} from '../context/DataContext';\n"+s.replace(/export default function About\(\)\s*\{/,'$&\n  const {data} = useData();').replace('src={photo}','src={data.profile.photo || photo}'));
edit('package.json',s=>{const p=JSON.parse(s);p.dependencies.jspdf='^4.0.0';return JSON.stringify(p,null,2)});
fs.rmSync('public/Hussain_Khan_CV.pdf',{force:true});
