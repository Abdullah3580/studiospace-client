"use client";
import {useState} from "react";
import {CATS} from "@/lib/api";
import {authClient} from "@/lib/auth-client";
export default function StudioForm({initial={},onSubmit,label}){
  const {data}=authClient.useSession();const u=data?.user;const [busy,setBusy]=useState(false);
  const go=async(e)=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));
    f.amenities=f.amenities.split(",").map(x=>x.trim()).filter(Boolean);setBusy(true);await onSubmit(f);setBusy(false);};
  const F=({n,l,t="text",...p})=><label className="block text-sm font-semibold">{l}<input name={n} type={t} required defaultValue={initial[n]} className="inp mt-1 font-normal" {...p}/></label>;
  return(<form onSubmit={go} className="card p-6 grid gap-4 md:grid-cols-2">
    <F n="title" l="Title"/>
    <label className="block text-sm font-semibold">Category<select name="category" defaultValue={initial.category||CATS[0]} className="inp mt-1 font-normal">{CATS.map(c=><option key={c}>{c}</option>)}</select></label>
    <F n="hourlyRate" l="Hourly Rate ($)" t="number" min="1"/><F n="deposit" l="Security Deposit ($)" t="number" min="0"/>
    <F n="capacity" l="Max Capacity" t="number" min="1"/><F n="location" l="Location / Address"/>
    <div className="md:col-span-2"><F n="image" l="Image URL" t="url"/></div>
    <div className="md:col-span-2"><label className="block text-sm font-semibold">Amenities (comma separated)<input name="amenities" required defaultValue={initial.amenities?.join(", ")} placeholder="Wi-Fi, Lighting kit, Green screen" className="inp mt-1 font-normal"/></label></div>
    <label className="block text-sm font-semibold md:col-span-2">Detailed Overview<textarea name="overview" required rows={4} defaultValue={initial.overview} className="inp mt-1 font-normal"/></label>
    <label className="block text-sm font-semibold">Host Name<input readOnly value={initial.ownerName||u?.name||""} className="inp mt-1 font-normal opacity-70"/></label>
    <label className="block text-sm font-semibold">Host Email<input readOnly value={initial.ownerEmail||u?.email||""} className="inp mt-1 font-normal opacity-70"/></label>
    <button disabled={busy} className="btn md:col-span-2">{busy?"Saving…":label}</button></form>);
}
