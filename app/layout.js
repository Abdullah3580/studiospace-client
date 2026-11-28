import "./globals.css";
import {Toaster} from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
export const metadata={title:"StudioSpace — Book Creative Studios by the Hour",description:"Discover and book photo studios, sound stages, podcast rooms and more."};
export default function RootLayout({children}){
  return(<html lang="en" suppressHydrationWarning><body><Toaster position="top-center"/><Navbar/><main className="min-h-[70vh]">{children}</main><Footer/></body></html>);
}
