"use client";
import Link from "next/link";
import toast from "react-hot-toast";
import {CATS} from "@/lib/api";
export default function Footer(){
  return(<footer className="mt-20 border-t" style={{borderColor:"var(--line)",background:"var(--card)"}}><div className="wrap py-10 grid gap-8 md:grid-cols-4 text-sm">
    <div className="space-y-2"><p className="font-extrabold text-xl">🎬 StudioSpace</p><p className="muted">A peer-to-peer marketplace where creators find and book inspiring studio spaces by the hour.</p></div>
    <div className="space-y-1"><p className="font-bold mb-2">Quick Links</p><Link className="block muted" href="/">Home</Link><Link className="block muted" href="/studios">Explore Studios</Link><Link className="block muted" href="/add-studio">Host Your Space</Link></div>
    <div className="space-y-1"><p className="font-bold mb-2">Popular Categories</p>{CATS.slice(0,4).map(c=><Link key={c} className="block muted" href={`/studios?category=${encodeURIComponent(c)}`}>{c}</Link>)}</div>
    <form className="space-y-2" onSubmit={e=>{e.preventDefault();e.target.reset();toast.success("Thanks for subscribing!");}}><p className="font-bold">Newsletter</p><input type="email" required placeholder="Your email" className="inp"/><button className="btn w-full">Subscribe</button>
      <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="inline-flex items-center gap-2 muted pt-2"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.4 8.4L23 22h-6.8l-5.3-7-6.1 7H1.7l7.9-9L1.3 2h7l4.8 6.4L18.9 2zm-1.2 18h1.9L6.8 3.9H4.8L17.7 20z"/></svg>Follow us on X</a></form></div>
    <p className="text-center muted text-xs pb-6">© 2026 StudioSpace. All rights reserved. Terms &amp; Privacy apply.</p></footer>);
}
