import {NextResponse} from "next/server";
import {getSessionCookie} from "better-auth/cookies";
export function middleware(req){
  if(getSessionCookie(req))return NextResponse.next();
  const u=new URL("/login",req.url);u.searchParams.set("redirect",req.nextUrl.pathname);
  return NextResponse.redirect(u);
}
export const config={matcher:["/add-studio","/my-listings","/my-bookings","/studios/edit/:path*"]};
