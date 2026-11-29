"use client";
import {useParams,useRouter} from "next/navigation";
import toast from "react-hot-toast";
import {api,useFetch} from "@/lib/api";
import StudioForm from "@/components/StudioForm";
import {Empty} from "@/components/StudioCard";
export default function Edit(){
  const {id}=useParams(),r=useRouter();const {d,loading,err}=useFetch(`/api/studios/${id}`);
  if(loading)return <div className="wrap py-10"><div className="card h-96 animate-pulse"/></div>;
  if(err||!d)return <div className="wrap py-10"><Empty title="Studio not found" text="Nothing to edit here." href="/my-listings" cta="My Listings"/></div>;
  const submit=async(f)=>{try{await api(`/api/studios/${id}`,{method:"PUT",body:f});toast.success("Studio updated!");r.push("/my-listings");}catch(e){toast.error(e.message);}};
  return <div className="wrap py-10 max-w-3xl"><h1 className="h2 mb-5">Update Studio</h1><StudioForm initial={d} onSubmit={submit} label="Save changes"/></div>;
}
