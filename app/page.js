"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {useFetch,CATS} from "@/lib/api";
import StudioCard,{Grid,Skel,Empty} from "@/components/StudioCard";
const SLIDES=[{e:"📸",h:"Shoot in a space built for your vision",t:"Cyc walls, natural light and pro lighting — booked by the hour.",g:"linear-gradient(135deg,#7c2d12,#f97316)"},
 {e:"🎙️",h:"Record crisp audio in treated rooms",t:"Podcast lounges and music suites with gear ready to roll.",g:"linear-gradient(135deg,#1e1b4b,#7c3aed)"},
 {e:"🎬",h:"Rent sound stages for your next production",t:"From short films to commercials, find the right stage near you.",g:"linear-gradient(135deg,#064e3b,#10b981)"}];
const ICON={"Photo Studio":"📸","Film Stage":"🎬","Podcast Lounge":"🎙️","Music Suite":"🎹","Workshop":"🎨"};
export default function Home(){
  const [i,setI]=useState(0);
  useEffect(()=>{const t=setInterval(()=>setI(x=>(x+1)%SLIDES.length),5000);return()=>clearInterval(t);},[]);
  const {d,loading,err}=useFetch("/api/studios?limit=6");
  const s=SLIDES[i];
  return(<>
    <section className="wrap pt-8"><div className="rounded-3xl text-white p-8 md:p-16 min-h-[26rem] flex flex-col justify-center gap-4 transition-all" style={{background:s.g}}>
      <div className="text-6xl">{s.e}</div><h1 className="text-3xl md:text-5xl font-extrabold max-w-2xl">{s.h}</h1><p className="max-w-xl opacity-90">{s.t}</p>
      <div className="flex gap-3 flex-wrap"><Link href="/studios" className="btn" style={{background:"#fff",color:"#111",borderColor:"#fff"}}>Explore Studios</Link><Link href="/add-studio" className="btn btn2" style={{color:"#fff",borderColor:"#fff"}}>Host Your Space</Link></div>
      <div className="flex gap-2 mt-2">{SLIDES.map((_,k)=><button key={k} aria-label={`Slide ${k+1}`} onClick={()=>setI(k)} className={`h-2 rounded-full ${k===i?"w-8 bg-white":"w-2 bg-white/50"}`}/>)}</div></div></section>
    <section className="wrap pt-14"><h2 className="h2 mb-5">Featured Studios</h2>
      {loading?<Skel/>:err?<p className="text-red-500">{err}</p>:!d?.length?<Empty title="No studios yet" text="Be the first to list a creative space." href="/add-studio" cta="Add New Studio"/>:<Grid>{d.map(x=><StudioCard key={x._id} s={x}/>)}</Grid>}</section>
    <section className="wrap pt-14"><h2 className="h2 mb-5">Browse by Category</h2>
      <div className="grid gap-4 grid-cols-2 md:grid-cols-5">{CATS.map(c=><Link key={c} href={`/studios?category=${encodeURIComponent(c)}`} className="card p-6 text-center hover:-translate-y-1 transition"><div className="text-4xl">{ICON[c]}</div><p className="font-semibold mt-2">{c}</p></Link>)}</div></section>
    <section id="how-it-works" className="wrap pt-14 scroll-mt-20"><h2 className="h2 mb-5">How Booking Works</h2>
      <div className="grid gap-4 md:grid-cols-4">{["Discover Spaces","Select Shoot Hours","Book Instantly","Create & Produce"].map((t,k)=><div key={t} className="card p-6"><div className="w-10 h-10 rounded-full grid place-items-center text-white font-bold mb-3" style={{background:"var(--accent)"}}>{k+1}</div><p className="font-bold">{t}</p></div>)}</div></section>
    <section id="guarantee" className="wrap pt-14 scroll-mt-20"><h2 className="h2 mb-5">Host Guarantee &amp; Creator Support</h2>
      <div className="grid gap-4 md:grid-cols-4">{[["🛡️","Liability Protection","Every booking is covered by our host protection policy."],["✅","Verified Profiles","Hosts and creators are identity-checked."],["🔧","Equipment Safety","Gear is inspected and safety rules are clearly listed."],["💬","24/7 Host Support","Our team is reachable any time you need help."]].map(([e,t,x])=><div key={t} className="card p-6"><div className="text-3xl">{e}</div><p className="font-bold mt-2">{t}</p><p className="muted text-sm">{x}</p></div>)}</div></section>
  </>);
}
