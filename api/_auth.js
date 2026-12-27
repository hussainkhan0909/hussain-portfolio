import crypto from 'node:crypto';
const secret=()=>{const s=process.env.JWT_SECRET;if(!s||s.length<32)throw new Error('JWT_SECRET missing or too short');return s};
const sign=p=>crypto.createHmac('sha256',secret()).update(p).digest('base64url');
const hash=v=>crypto.createHash('sha256').update(String(v)).digest();
export const same=(a,b)=>crypto.timingSafeEqual(hash(a),hash(b));
export const createToken=()=>{const p=Buffer.from(JSON.stringify({exp:Date.now()+8*3600e3})).toString('base64url');return `${p}.${sign(p)}`};
export const verify=req=>{
  const [p,s]=(req.headers.authorization||'').replace('Bearer ','').split('.');
  return Boolean(p&&s&&same(s,sign(p))&&JSON.parse(Buffer.from(p,'base64url')).exp>Date.now());
};
