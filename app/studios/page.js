"use client";
import {useEffect,useState} from "react";
import {useFetch,CATS} from "@/lib/api";
import StudioCard,{Grid,Skel,Empty} from "@/components/StudioCard";
export default function Studios(){
  const [cat,setCat]=useState(""),[q,setQ]=useState(""),[sort,setSort]=useState("");
  useEffect(()=>{setCat(new URLSearchParams(location.search).get("category")||"");},[]);
  const {d,loading,err}=useFetch(`/api/studios?${cat?`category=${encodeURIComponent(cat)}&`:""}search=${encodeURIComponent(q)}`);
  const list=[...(d||[])];if(sort==="asc")list.sort((a,b)=>a.hourlyRate-b.hourlyRate);if(sort==="desc")list.sort((a,b)=>b.hourlyRate-a.hourlyRate);
  return(<div className="wrap py-10"><h1 className="h2 mb-5">Explore Studios</h1>
    <div className="grid gap-3 md:grid-cols-3 mb-6"><input className="inp" placeholder="Search by studio name" value={q} onChange={e=>setQ(e.target.value)}/>
      <select className="inp" value={cat} onChange={e=>setCat(e.target.value)}><option value="">All categories</option>{CATS.map(c=><option key={c}>{c}</option>)}</select>
      <select className="inp" value={sort} onChange={e=>setSort(e.target.value)}><option value="">Sort by price</option><option value="asc">Low to high</option><option value="desc">High to low</option></select></div>
    {loading?<Skel/>:err?<p className="text-red-500">{err}</p>:!list.length?<Empty title="No studios found" text="Try a different search or category." href="/add-studio" cta="Host Your Space"/>:<Grid>{list.map(x=><StudioCard key={x._id} s={x}/>)}</Grid>}</div>);
}
