import {same,createToken} from './_auth.js';
const tries=new Map();
export default function handler(req,res){
  const {ADMIN_EMAIL,ADMIN_PASSWORD}=process.env;
  if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'});
  if(!ADMIN_EMAIL||!ADMIN_PASSWORD) return res.status(500).json({error:'Admin login is not set up'});
  const ip=req.headers['x-forwarded-for']||req.socket.remoteAddress;
  let t=tries.get(ip);
  if(!t||Date.now()>t.until){t={n:0,until:Date.now()+15*60e3};tries.set(ip,t)}
  if(++t.n>10) return res.status(429).json({error:'Too many attempts. Try again in 15 minutes.'});
  const {email='',password=''}=req.body||{};
  if(!(same(email,ADMIN_EMAIL)&&same(password,ADMIN_PASSWORD))) return res.status(401).json({error:'Wrong email or password'});
  tries.delete(ip);
  res.status(200).json({token:createToken()});
}
