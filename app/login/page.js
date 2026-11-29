"use client";
import Link from "next/link";
import {useState} from "react";
import {useRouter} from "next/navigation";
import toast from "react-hot-toast";
import {authClient} from "@/lib/auth-client";
const back=()=>{const b=new URLSearchParams(location.search).get("redirect");return b&&b.startsWith("/")&&!b.startsWith("//")?b:"/";};
export default function Login(){
  const r=useRouter(),[busy,setBusy]=useState(false);
  const submit=async(e)=>{e.preventDefault();const f=new FormData(e.target);setBusy(true);
    const {error}=await authClient.signIn.email({email:f.get("email"),password:f.get("password")});setBusy(false);
    if(error)return toast.error(error.message||"Login failed. Check your email and password.");
    toast.success("Welcome back!");r.push(back());r.refresh();};
  return(<div className="max-w-md mx-auto px-4 py-12"><form onSubmit={submit} className="card p-6 space-y-4"><h1 className="h2">Login</h1>
    <input name="email" type="email" required placeholder="Email" className="inp"/><input name="password" type="password" required placeholder="Password" className="inp"/>
    <button type="button" className="text-sm" style={{color:"var(--accent)"}} onClick={()=>toast("Password reset is coming soon")}>Forgot Password?</button>
    <button disabled={busy} className="btn w-full">{busy?"Logging in…":"Login"}</button>
    <button type="button" className="btn btn2 w-full" onClick={()=>authClient.signIn.social({provider:"google",callbackURL:back()})}>Continue with Google</button>
    <p className="text-sm text-center">New here? <Link href="/register" className="font-bold" style={{color:"var(--accent)"}}>Register</Link></p></form></div>);
}
