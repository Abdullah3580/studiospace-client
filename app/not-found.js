import Link from "next/link";
export default function NotFound(){
  return(<div className="text-center py-24 px-4"><div className="text-8xl">🎞️</div><h1 className="h2 mt-2">404 — Scene Not Found</h1><p className="muted my-3">This take ended up on the cutting-room floor.</p><Link href="/" className="btn">Return to Home</Link></div>);
}
