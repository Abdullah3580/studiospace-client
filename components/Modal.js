"use client";
export default function Modal({open,onClose,title,children}){
  if(!open)return null;
  return(<div className="fixed inset-0 z-50 bg-black/60 grid place-items-center p-4" onClick={onClose}>
    <div className="card w-full max-w-md p-6 space-y-4" onClick={e=>e.stopPropagation()}><h3 className="text-xl font-bold">{title}</h3>{children}</div></div>);
}
