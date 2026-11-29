import Link from "next/link";
export default function StudioCard({s}){
  return(<div className="card overflow-hidden flex flex-col h-full">
    <div className="relative"><img src={s.image} alt={s.title} className="w-full h-48 object-cover"/>
      <span className="absolute top-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full">{s.category}</span>
      <span className="absolute top-3 right-3 bg-amber-400 text-black text-xs font-bold px-2 py-1 rounded-full">★ {s.rating?s.rating:"New"}</span></div>
    <div className="p-4 flex flex-col gap-1 flex-1"><h3 className="font-bold text-lg line-clamp-1">{s.title}</h3>
      <p className="muted text-sm line-clamp-1">📍 {s.location}</p>
      <p className="font-bold" style={{color:"var(--accent)"}}>${s.hourlyRate} / hr</p>
      <Link href={`/studios/${s._id}`} className="btn mt-auto text-center">View Details</Link></div></div>);
}
export function Grid({children}){return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;}
export function Skel({n=6}){return <Grid>{Array.from({length:n}).map((_,i)=><div key={i} className="card h-80 animate-pulse"/>)}</Grid>;}
export function Empty({title,text,href,cta}){
  return(<div className="card text-center py-16 px-4"><div className="text-5xl">🎬</div><h3 className="text-xl font-bold mt-2">{title}</h3><p className="muted my-2">{text}</p>{href&&<Link href={href} className="btn">{cta}</Link>}</div>);
}
