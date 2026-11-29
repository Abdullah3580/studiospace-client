"use client";
import Link from "next/link";
import {useState} from "react";
import {useRouter} from "next/navigation";
import toast from "react-hot-toast";
import {authClient} from "@/lib/auth-client";
export default function Register(){
  const r=useRouter(),[busy,setBusy]=useState(false),[err,setErr]=useState("");
  const submit=async(e)=>{e.preventDefault();const f=new FormData(e.target),p=String(f.get("password"));
    const bad=!/[A-Z]/.test(p)?"Password must have an uppercase letter":!/[a-z]/.test(p)?"Password must have a lowercase letter":p.length<6?"Password must be at least 6 characters":"";
    setErr(bad);if(bad)return toast.error(bad);
    setBusy(true);const {error}=await authClient.signUp.email({name:f.get("name"),email:f.get("email"),password:p,image:f.get("photo")||undefined});setBusy(false);
    if(error)return toast.error(error.message||"Registration failed");
    toast.success("Account created! Please log in.");r.push("/login");};
  return(<div className="max-w-md mx-auto px-4 py-12"><form onSubmit={submit} className="card p-6 space-y-4"><h1 className="h2">Create account</h1>
    <input name="name" required placeholder="Name" className="inp"/><input name="email" type="email" required placeholder="Email" className="inp"/>
    <input name="photo" type="url" placeholder="Photo URL" className="inp"/><input name="password" type="password" required placeholder="Password" className="inp"/>
    {err&&<p className="text-red-500 text-sm">{err}</p>}
    <button disabled={busy} className="btn w-full">{busy?"Creating…":"Register"}</button>
    <button type="button" className="btn btn2 w-full" onClick={()=>authClient.signIn.social({provider:"google",callbackURL:"/"})}>Continue with Google</button>
    <p className="text-sm text-center">Already registered? <Link href="/login" className="font-bold" style={{color:"var(--accent)"}}>Login</Link></p></form></div>);
}
