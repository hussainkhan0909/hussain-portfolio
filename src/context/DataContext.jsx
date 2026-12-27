import {createContext,useContext,useEffect,useState} from 'react';
import base from '../data.json';
import extra from '../seed.json';
const Ctx=createContext();
export const useData=()=>useContext(Ctx);
const seed={...base,...extra};
export let latest=seed;
export function DataProvider({children}){
  const [data,setData]=useState(seed);
  const [ready,setReady]=useState(false);
  latest=data;
  useEffect(()=>{
    fetch('/api/data').then(r=>r.ok?r.json():Promise.reject()).then(r=>{if(r.data)setData({...seed,...r.data});setReady(true)}).catch(()=>{});
  },[]);
  const save=async next=>{
    try{
      const r=await fetch('/api/data',{method:'PUT',headers:{'Content-Type':'application/json',Authorization:`Bearer ${sessionStorage.getItem('token')}`},body:JSON.stringify({data:next})});
      if(!r.ok) throw new Error((await r.json()).error);
      setData(next);return true;
    }catch(e){alert(`Not saved: ${e.message}`);return false}
  };
  const add=(k,item)=>save({...data,[k]:[...data[k],{...item,id:Date.now()}]});
  const update=(k,id,item)=>save({...data,[k]:data[k].map(x=>x.id===id?{...item,id}:x)});
  const remove=(k,id)=>save({...data,[k]:data[k].filter(x=>x.id!==id)});
  const saveProfile=profile=>save({...data,profile});
  return <Ctx.Provider value={{data,ready,add,update,remove,saveProfile}}>{children}</Ctx.Provider>;
}
