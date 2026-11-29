"use client";
import {useState} from "react";
import toast from "react-hot-toast";
import {api,useFetch} from "@/lib/api";
import Modal from "@/components/Modal";
import {Empty} from "@/components/StudioCard";
const COL={Pending:"bg-amber-100 text-amber-800",Confirmed:"bg-green-100 text-green-800",Completed:"bg-blue-100 text-blue-800",Cancelled:"bg-red-100 text-red-800"};
export default function MyBookings(){
  const {d,loading,err,reload}=useFetch("/api/my-bookings");const [c,setC]=useState(null);
  const cancel=async()=>{try{await api(`/api/bookings/${c._id}/cancel`,{method:"PATCH"});toast.success("Booking cancelled");reload();}catch(e){toast.error(e.message);}setC(null);};
  return(<div className="wrap py-10"><h1 className="h2 mb-5">My Bookings</h1>
    {loading?<div className="card h-48 animate-pulse"/>:err?<p className="text-red-500">{err}</p>:!d?.length?<Empty title="No bookings yet" text="Find a space and reserve your first slot." href="/studios" cta="Explore Studios"/>:
    <div className="grid gap-4 md:grid-cols-2">{d.map(b=><div key={b._id} className="card p-4 flex gap-4"><img src={b.studioImage} alt="" className="w-28 h-28 object-cover rounded-xl"/>
      <div className="flex-1 space-y-1"><p className="font-bold">{b.studioTitle}</p><p className="muted text-sm">{b.date} · {b.startHour}:00 – {b.endHour}:00</p><p className="font-semibold">Total ${b.total}</p>
        <div className="flex items-center gap-2 pt-1"><span className={`text-xs font-bold px-2 py-1 rounded-full ${COL[b.status]}`}>{b.status}</span>{b.status==="Pending"&&<button className="btn btn2 !py-1 text-sm" onClick={()=>setC(b)}>Cancel Booking</button>}</div></div></div>)}</div>}
    <Modal open={!!c} onClose={()=>setC(null)} title="Cancel this booking?"><p className="muted">Your pending request for “{c?.studioTitle}” will be cancelled.</p>
      <div className="flex gap-3"><button className="btn !bg-red-600 !border-red-600 flex-1" onClick={cancel}>Yes, cancel</button><button className="btn btn2" onClick={()=>setC(null)}>Go back</button></div></Modal></div>);
}
