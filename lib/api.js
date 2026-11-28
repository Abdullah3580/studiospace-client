"use client";
import {useEffect,useState} from "react";
export async function api(path,opts={}){
  const go=()=>fetch("/server"+path,{method:opts.method||"GET",headers:{"Content-Type":"application/json"},body:opts.body?JSON.stringify(opts.body):undefined});
  let r=await go();
  if(r.status===401){await fetch("/api/jwt",{method:"POST"});r=await go();}
  const d=await r.json().catch(()=>({}));
  if(!r.ok)throw new Error(d.message||"Something went wrong");
  return d;
}
export function useFetch(path){
  const [d,setD]=useState(null),[loading,setL]=useState(!!path),[err,setE]=useState(""),[n,setN]=useState(0);
  useEffect(()=>{if(!path)return;let ok=true;setL(true);setE("");
    api(path).then(x=>ok&&setD(x)).catch(e=>ok&&setE(e.message)).finally(()=>ok&&setL(false));
    return()=>{ok=false};},[path,n]);
  return {d,loading,err,reload:()=>setN(x=>x+1)};
}
export const CATS=["Photo Studio","Film Stage","Podcast Lounge","Music Suite","Workshop"];
