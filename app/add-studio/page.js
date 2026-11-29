"use client";
import {useRouter} from "next/navigation";
import toast from "react-hot-toast";
import {api} from "@/lib/api";
import StudioForm from "@/components/StudioForm";
export default function AddStudio(){
  const r=useRouter();
  const submit=async(f)=>{try{await api("/api/studios",{method:"POST",body:f});toast.success("Studio listed successfully!");r.push("/my-listings");}catch(e){toast.error(e.message);}};
  return <div className="wrap py-10 max-w-3xl"><h1 className="h2 mb-5">Add New Studio</h1><StudioForm onSubmit={submit} label="List my studio"/></div>;
}
