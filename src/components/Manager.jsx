import {useState} from 'react';
import {useData} from '../context/DataContext';
async function upload(file){
  const img=await createImageBitmap(file);
  const s=Math.min(1,1400/Math.max(img.width,img.height));
  const c=Object.assign(document.createElement('canvas'),{width:img.width*s,height:img.height*s});
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  const r=await fetch('/api/image',{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${sessionStorage.getItem('token')}`},body:JSON.stringify({image:c.toDataURL('image/jpeg',.82).split(',')[1]})});
  const body=await r.json();
  if(!r.ok) throw new Error(body.error);
  return body.url;
}
export default function Manager({type,fields}){
  const {data,add,update,remove,saveProfile}=useData();
  const single=type==='profile';
  const [editing,setEditing]=useState(null);
  const [busy,setBusy]=useState(false);
  const current=single?data.profile:editing;
  const submit=async e=>{
    e.preventDefault();const form=e.target;setBusy(true);
    try{
      const fd=new FormData(form),item={};
      for(const [name,,kind] of fields){
        const v=fd.get(name);
        item[name]=kind==='image'?(v.size?await upload(v):current?.[name]||''):v;
      }
      const ok=await(single?saveProfile(item):editing?update(type,editing.id,item):add(type,item));
      if(ok&&!single){setEditing(null);form.reset()}
      if(ok&&single) alert('Saved');
    }catch(err){alert(err.message)}
    setBusy(false);
  };
  return (<div className="grid gap-6 lg:grid-cols-2">
    <form key={editing?.id||type} onSubmit={submit} className="card space-y-4">
      <h2 className="text-xl font-semibold">{single?'Edit profile':editing?'Edit item':'Add new'}</h2>
      {fields.map(([name,label,kind])=>{
        const Field=kind==='area'?'textarea':'input';
        return (<label key={name} className="block text-sm font-semibold">{label}
          {kind==='image'
            ?<input type="file" name={name} accept="image/*" className="field mt-1"/>
            :<Field name={name} rows={kind==='area'?4:undefined} defaultValue={current?.[name]||''} required={name==='title'||name==='name'||name==='role'||name==='group'} className="field mt-1 font-normal"/>}
        </label>);
      })}
      <button disabled={busy} className="btn">{busy?'Saving...':single||editing?'Save changes':'Add'}</button>
      {editing&&<button type="button" onClick={()=>setEditing(null)} className="ml-4 underline">Cancel</button>}
    </form>
    {!single&&<ul className="space-y-3">{data[type].map(x=>(
      <li key={x.id} className="card flex items-center gap-4 !p-4">
        <span className="min-w-0 flex-1 truncate font-semibold">{x.title||x.name||x.role||x.group}</span>
        <button onClick={()=>setEditing(x)} className="text-brand dark:text-pop">Edit</button>
        <button onClick={()=>confirm('Delete this item?')&&remove(type,x.id)} className="text-red-500">Delete</button>
      </li>))}</ul>}
  </div>);
}
