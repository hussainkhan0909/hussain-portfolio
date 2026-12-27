import {ObjectId,Binary} from 'mongodb';
import {verify} from './_auth.js';
import {db} from './_db.js';
export default async function handler(req,res){
  try{
    if(req.method==='GET'){
      const id=req.query.id;
      if(!ObjectId.isValid(id)) return res.status(404).end();
      const doc=await (await db()).collection('images').findOne({_id:new ObjectId(id)});
      if(!doc) return res.status(404).end();
      res.setHeader('Content-Type','image/jpeg');
      res.setHeader('X-Content-Type-Options','nosniff');
      res.setHeader('Cache-Control','public, max-age=31536000, immutable');
      return res.end(doc.file.buffer);
    }
    if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'});
    if(!verify(req)) return res.status(401).json({error:'Please sign in again'});
    const file=Buffer.from(String(req.body?.image||''),'base64');
    if(file[0]!==0xff||file[1]!==0xd8||file.length>1.5e6) return res.status(400).json({error:'Invalid or too large image'});
    const {insertedId}=await (await db()).collection('images').insertOne({file:new Binary(file)});
    res.status(200).json({url:`/api/image?id=${insertedId}`});
  }catch(e){console.error(e);res.status(500).json({error:'Server error'})}
}
