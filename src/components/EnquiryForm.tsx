"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";

export default function EnquiryForm({ mode = "partner" }: { mode?: "partner" | "contact" }) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", business: "", email: "", type: "Hotel or lodge", message: "" });
  const partner = mode === "partner";
  function submit(e: FormEvent) { e.preventDefault(); setSent(true); }
  if (sent) return <div className="enquiry-success"><span><Check size={22}/></span><p className="eyebrow">MESSAGE PREPARED</p><h3>{partner ? "A good connection starts here." : "Thank you for reaching out."}</h3><p>Your details have been captured in this website demo. Connect a secure form service or backend to deliver real enquiries to the Kenaura team.</p><button className="button button-clay" onClick={()=>setSent(false)}>Send another <ArrowUpRight size={14}/></button></div>;
  return <form className="enquiry-form" onSubmit={submit}>
    {partner && <label>BUSINESS NAME<input required value={form.business} onChange={e=>setForm({...form,business:e.target.value})} placeholder="Your property or business"/></label>}
    <label>{partner ? "CONTACT NAME" : "YOUR NAME"}<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name"/></label>
    <label>EMAIL ADDRESS<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label>
    {partner && <label>BUSINESS TYPE<select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option>Hotel or lodge</option><option>Tour operator</option><option>Activity or experience</option><option>Transport provider</option><option>Restaurant or food experience</option><option>Other</option></select></label>}
    <label>{partner ? "TELL US A LITTLE ABOUT YOUR BUSINESS" : "HOW CAN WE HELP?"}<textarea rows={4} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder={partner ? "What makes your experience special?" : "Tell us what you're thinking about…"}/></label>
    <button className="button button-clay button-wide" type="submit">{partner ? "Send partner enquiry" : "Send message"} <ArrowUpRight size={15}/></button>
    <p className="form-legal">Demo form only. No message is sent until a backend or form delivery service is connected.</p>
  </form>;
}
