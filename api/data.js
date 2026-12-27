import {verify} from './_auth.js';
import {db} from './_db.js';
const lists=['projects','skills','featured','experience','education','certifications'];
export default async function handler(req,res){
  try{
    if(req.method==='GET'){
      const doc=await (await db()).collection('content').findOne({_id:'main'});
      return res.status(200).json({data:doc?.data??null});
    }
    if(req.method!=='PUT') return res.status(405).json({error:'Method not allowed'});
    if(!verify(req)) return res.status(401).json({error:'Please sign in again'});
    const {data}=req.body||{};
    if(!lists.every(k=>Array.isArray(data?.[k]))||typeof data.profile!=='object') return res.status(400).json({error:'Invalid data'});
    await (await db()).collection('content').updateOne({_id:'main'},{$set:{data}},{upsert:true});
    res.status(200).json({ok:true});
  }catch(e){console.error(e);res.status(500).json({error:'Server error'})}
}
