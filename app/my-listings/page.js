"use client";
import Link from "next/link";
import {useState} from "react";
import toast from "react-hot-toast";
import {api,useFetch} from "@/lib/api";
import Modal from "@/components/Modal";
import {Empty} from "@/components/StudioCard";
export default function MyListings(){
  const {d,loading,err,reload}=useFetch("/api/my-studios");const [del,setDel]=useState(null);
  const remove=async()=>{try{await api(`/api/studios/${del._id}`,{method:"DELETE"});toast.success("Studio deleted");reload();}catch(e){toast.error(e.message);}setDel(null);};
  return(<div className="wrap py-10"><div className="flex justify-between items-center mb-5"><h1 className="h2">My Studio Listings</h1><Link href="/add-studio" className="btn">+ Add Studio</Link></div>
    {loading?<div className="card h-48 animate-pulse"/>:err?<p className="text-red-500">{err}</p>:!d?.length?<Empty title="No listings yet" text="List your first creative space and start earning." href="/add-studio" cta="Add New Studio"/>:
    <div className="card overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-left muted"><th className="p-3">Studio</th><th>Category</th><th>Rate</th><th>Location</th><th className="pr-3">Actions</th></tr></thead><tbody>
      {d.map(s=><tr key={s._id} className="border-t" style={{borderColor:"var(--line)"}}><td className="p-3 flex items-center gap-3"><img src={s.image} alt="" className="w-14 h-10 object-cover rounded"/>{s.title}</td><td>{s.category}</td><td>${s.hourlyRate}/hr</td><td>{s.location}</td>
        <td className="pr-3 whitespace-nowrap"><Link href={`/studios/edit/${s._id}`} className="btn btn2 mr-2 !py-1">Update</Link><button className="btn !py-1 !bg-red-600 !border-red-600" onClick={()=>setDel(s)}>Delete</button></td></tr>)}</tbody></table></div>}
    <Modal open={!!del} onClose={()=>setDel(null)} title="Delete this studio?"><p className="muted">“{del?.title}” will be permanently removed.</p>
      <div className="flex gap-3"><button className="btn !bg-red-600 !border-red-600 flex-1" onClick={remove}>Yes, delete</button><button className="btn btn2" onClick={()=>setDel(null)}>Keep it</button></div></Modal></div>);
}
