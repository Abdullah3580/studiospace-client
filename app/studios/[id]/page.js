"use client";
import {useState} from "react";
import {useParams,useRouter} from "next/navigation";
import toast from "react-hot-toast";
import {api,useFetch} from "@/lib/api";
import {authClient} from "@/lib/auth-client";
import Modal from "@/components/Modal";
import {Empty} from "@/components/StudioCard";
export default function Details(){
  const {id}=useParams(),r=useRouter();const {data:session}=authClient.useSession();
  const {d:s,loading,err}=useFetch(`/api/studios/${id}`);
  const [open,setOpen]=useState(false),[busy,setBusy]=useState(false);
  if(loading)return <div className="wrap py-10"><div className="card h-96 animate-pulse"/></div>;
  if(err||!s)return <div className="wrap py-10"><Empty title="Studio not found" text="This listing may have been removed." href="/studios" cta="Explore Studios"/></div>;
  const book=async(e)=>{e.preventDefault();const f=new FormData(e.target);setBusy(true);
    try{await api("/api/bookings",{method:"POST",body:{studioId:id,date:f.get("date"),startHour:f.get("start"),endHour:f.get("end")}});toast.success("Booking request sent!");setOpen(false);r.push("/my-bookings");}
    catch(x){toast.error(x.message);}setBusy(false);};
  const hours=Array.from({length:25},(_,h)=>h);
  const start=()=>session?setOpen(true):r.push(`/login?redirect=/studios/${id}`);
  return(<div className="wrap py-10 grid gap-8 lg:grid-cols-2">
    <img src={s.image} alt={s.title} className="w-full rounded-2xl object-cover max-h-[28rem]"/>
    <div className="space-y-4"><span className="text-xs px-3 py-1 rounded-full text-white" style={{background:"var(--accent)"}}>{s.category}</span>
      <h1 className="h2">{s.title}</h1><p className="muted">📍 {s.location} · ★ {s.rating?s.rating:"New"}</p>
      <div className="grid grid-cols-3 gap-3 text-center">{[["Hourly rate",`$${s.hourlyRate}`],["Deposit",`$${s.deposit}`],["Capacity",s.capacity]].map(([k,v])=><div key={k} className="card p-3"><p className="muted text-xs">{k}</p><p className="font-bold">{v}</p></div>)}</div>
      <p>{s.overview}</p>
      <div><p className="font-bold mb-2">Amenities</p><div className="flex flex-wrap gap-2">{s.amenities?.map(a=><span key={a} className="card px-3 py-1 text-sm">{a}</span>)}</div></div>
      <div className="card p-4"><p className="font-bold">Hosted by {s.ownerName}</p><p className="muted text-sm">{s.ownerEmail}</p></div>
      <div className="card p-4"><p className="font-bold">Reviews</p><p className="muted text-sm">No reviews yet. Be the first creator to share your experience.</p></div>
      <button className="btn w-full" onClick={start}>Book Workspace Now</button></div>
    <Modal open={open} onClose={()=>setOpen(false)} title="Book this workspace"><form onSubmit={book} className="space-y-3">
      <input name="date" type="date" required min={new Date().toISOString().slice(0,10)} className="inp"/>
      <div className="grid grid-cols-2 gap-3"><select name="start" className="inp" defaultValue="9">{hours.slice(0,24).map(h=><option key={h} value={h}>{h}:00</option>)}</select>
        <select name="end" className="inp" defaultValue="12">{hours.slice(1).map(h=><option key={h} value={h}>{h}:00</option>)}</select></div>
      <div className="flex gap-3"><button disabled={busy} className="btn flex-1">{busy?"Booking…":"Confirm request"}</button><button type="button" className="btn btn2" onClick={()=>setOpen(false)}>Cancel</button></div></form></Modal></div>);
}
