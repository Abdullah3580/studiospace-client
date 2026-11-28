"use client";
import Link from "next/link";
import {usePathname,useRouter} from "next/navigation";
import {useEffect,useState} from "react";
import toast from "react-hot-toast";
import {authClient} from "@/lib/auth-client";
export default function Navbar(){
  const path=usePathname(),r=useRouter();const {data,isPending}=authClient.useSession();
  const [open,setOpen]=useState(false),[dark,setDark]=useState(false);
  useEffect(()=>{const d=localStorage.getItem("theme")==="dark";setDark(d);document.documentElement.classList.toggle("dark",d);},[]);
  const toggle=()=>{const d=!dark;setDark(d);localStorage.setItem("theme",d?"dark":"light");document.documentElement.classList.toggle("dark",d);};
  const out=async()=>{await authClient.signOut();await fetch("/api/jwt",{method:"DELETE"});setOpen(false);toast.success("Logged out successfully");r.push("/");r.refresh();};
  const L=({href,children})=><Link href={href} className={`px-2 py-1 text-sm font-semibold border-b-2 ${path===href?"border-[var(--accent)] text-[var(--accent)]":"border-transparent"}`}>{children}</Link>;
  const u=data?.user;
  return(<header className="sticky top-0 z-40 border-b" style={{background:"var(--bg)",borderColor:"var(--line)"}}><div className="wrap flex items-center justify-between h-16 gap-2">
    <Link href="/" className="flex items-center gap-2 font-extrabold text-xl"><span className="text-2xl">🎬</span>StudioSpace</Link>
    <nav className="hidden md:flex gap-3"><L href="/">Home</L><L href="/studios">Explore Studios</L><L href="/#how-it-works">How It Works</L><L href="/#guarantee">About Us</L></nav>
    <div className="flex items-center gap-2 relative">
      <button onClick={toggle} aria-label="Toggle theme" className="text-xl">{dark?"☀️":"🌙"}</button>
      {isPending?<div className="w-9 h-9 rounded-full animate-pulse card"/>:u?<>
        <button onClick={()=>setOpen(!open)}>{u.image?<img src={u.image} alt={u.name} className="w-9 h-9 rounded-full object-cover"/>:<span className="w-9 h-9 rounded-full grid place-items-center text-white font-bold" style={{background:"var(--accent)"}}>{u.name?.[0]}</span>}</button>
        {open&&<div className="card absolute right-0 top-12 w-52 p-2 flex flex-col text-sm" onClick={()=>setOpen(false)}>
          <p className="px-3 py-2 font-bold border-b" style={{borderColor:"var(--line)"}}>{u.name}</p>
          <Link className="px-3 py-2" href="/my-listings">Dashboard</Link><Link className="px-3 py-2" href="/add-studio">Add New Studio</Link>
          <Link className="px-3 py-2" href="/my-listings">My Studio Listings</Link><Link className="px-3 py-2" href="/my-bookings">My Bookings</Link>
          <button className="px-3 py-2 text-left text-red-500" onClick={out}>Logout</button></div>}</>:<>
        <Link href="/login" className="btn btn2 text-sm">Login</Link><Link href="/register" className="btn text-sm">Register</Link></>}
    </div></div>
    <nav className="md:hidden wrap flex gap-3 pb-2 overflow-x-auto"><L href="/">Home</L><L href="/studios">Explore Studios</L><L href="/#how-it-works">How It Works</L><L href="/#guarantee">About Us</L></nav></header>);
}
