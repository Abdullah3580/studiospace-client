import {NextResponse} from "next/server";
import {headers} from "next/headers";
import jwt from "jsonwebtoken";
import {auth} from "@/lib/auth";
const opt={httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/"};
export async function POST(){
  const s=await auth.api.getSession({headers:await headers()});
  if(!s)return NextResponse.json({message:"Unauthorized: please log in again"},{status:401});
  const token=jwt.sign({email:s.user.email,name:s.user.name},process.env.JWT_SECRET,{expiresIn:"7d"});
  const res=NextResponse.json({ok:true});res.cookies.set("studio_token",token,{...opt,maxAge:604800});return res;
}
export async function DELETE(){const res=NextResponse.json({ok:true});res.cookies.set("studio_token","",{...opt,maxAge:0});return res;}
