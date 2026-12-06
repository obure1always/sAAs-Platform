"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check, Copy, MapPin, Users } from "lucide-react";

const allInterests = ["Wildlife", "Beaches", "Culture", "Food", "Adventure", "Photography", "Wellness", "Family time"];
const occasions = ["Just exploring", "Honeymoon", "Anniversary", "Birthday", "Family holiday", "Friends' getaway"];

type TripForm = { startDate: string; endDate: string; travellers: string; budget: string; currency: string; destination: string; accommodation: string; occasion: string; interests: string[]; requests: string };
const initial: TripForm = { startDate: "", endDate: "", travellers: "2", budget: "1500–3000", currency: "USD", destination: "I'm open to ideas", accommodation: "A thoughtful mix", occasion: "Just exploring", interests: ["Wildlife", "Beaches"], requests: "" };

export default function Planner() {
  const [form, setForm] = useState<TripForm>(initial);
  const [step, setStep] = useState(0);
  const [created, setCreated] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [today, setToday] = useState("");

  useEffect(() => {
    const localDate = new Date();
    localDate.setMinutes(localDate.getMinutes() - localDate.getTimezoneOffset());
    setToday(localDate.toISOString().slice(0, 10));
    const params = new URLSearchParams(window.location.search);
    const destination = params.get("destination");
    if (destination) setForm(f => ({ ...f, destination }));
  }, []);

  const nights = useMemo(() => {
    if (!form.startDate || !form.endDate) return 0;
    return Math.max(0, Math.round((new Date(`${form.endDate}T00:00:00`).getTime() - new Date(`${form.startDate}T00:00:00`).getTime()) / 86400000));
  }, [form.startDate, form.endDate]);
  const change = <K extends keyof TripForm>(key: K, value: TripForm[K]) => setForm(f => ({ ...f, [key]: value }));
  const toggleInterest = (value: string) => change("interests", form.interests.includes(value) ? form.interests.filter(i => i !== value) : [...form.interests, value]);

  function next() {
    setError("");
    if (step === 0 && (!form.startDate || !form.endDate || (today && form.startDate < today) || nights <= 0)) { setError("Choose a valid arrival date and a departure date after it."); return; }
    if (step === 2 && form.interests.length === 0) { setError("Choose at least one experience that interests you."); return; }
    setStep(s => Math.min(3, s + 1));
  }
  function submit(e: FormEvent) { e.preventDefault(); setCreated(true); }
  const brief = `KENAURA TRIP BRIEF\nDates: ${form.startDate} to ${form.endDate} (${nights} nights)\nTravellers: ${form.travellers}\nDestination: ${form.destination}\nBudget: ${form.currency} ${form.budget} per person\nAccommodation: ${form.accommodation}\nOccasion: ${form.occasion}\nInterests: ${form.interests.join(", ")}\nSpecial requests: ${form.requests || "None shared yet"}\n\nThis is an enquiry brief only. Availability, costs and bookings are subject to confirmation by a Kenaura travel specialist.`;

  async function copyBrief() {
    try { await navigator.clipboard.writeText(brief); setError(""); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { setError("Copy isn't available in this browser. You can still select and copy the trip brief."); }
  }

  return (
    <main className="planner-page">
      <div className="planner-topline"><Link href="/" className="back-home"><ArrowLeft size={15}/> Back to Kenaura</Link><span>PERSONAL TRIP PLANNER</span></div>
      <div className="planner-layout">
        <aside className="planner-aside">
          <p className="eyebrow">KENYA, MADE PERSONAL</p>
          <h1>Let's shape<br/><em>your journey.</em></h1>
          <p>A few thoughtful details help us understand what a great trip looks like to you. You can change anything later.</p>
          <div className="planner-aside-image"/>
          <div className="planner-assurance"><span><ShieldIcon/></span><p><b>No pressure. No instant booking.</b><br/>This creates a trip brief for discussion. A specialist will confirm availability and final prices.</p></div>
        </aside>
        <section className="planner-panel">
          {!created ? <>
            <div className="planner-progress-head"><span>YOUR JOURNEY</span><span>STEP {step + 1} / 4</span></div>
            <div className="planner-progress"><span style={{width:`${(step+1)*25}%`}}/></div>
            <form onSubmit={submit}>
              {step === 0 && <div className="planner-step">
                <p className="step-kicker">01 / WHEN</p><h2>When would you<br/><em>like to be here?</em></h2><p className="step-intro">Choose your preferred arrival and departure dates. Flexible dates are welcome too.</p>
                <div className="date-grid"><label><span>ARRIVAL DATE</span><div className="date-input"><CalendarDays size={17}/><input type="date" min={today || undefined} value={form.startDate} onChange={e=>{change("startDate",e.target.value); if(form.endDate && e.target.value >= form.endDate) change("endDate","");}} required/></div></label><label><span>DEPARTURE DATE</span><div className="date-input"><CalendarDays size={17}/><input type="date" min={form.startDate || today || undefined} value={form.endDate} onChange={e=>change("endDate",e.target.value)} required/></div></label></div>
                {nights > 0 && <p className="date-hint"><Check size={14}/> {nights} {nights === 1 ? "night" : "nights"} in Kenya</p>}
                <label className="field-label">HOW MANY PEOPLE ARE TRAVELLING?<select value={form.travellers} onChange={e=>change("travellers",e.target.value)}><option value="1">Just me</option><option value="2">2 travellers</option><option value="3–4">3–4 travellers</option><option value="5–8">5–8 travellers</option><option value="9+">9 or more</option><option value="Family with children">Family with children</option></select></label>
              </div>}
              {step === 1 && <div className="planner-step">
                <p className="step-kicker">02 / THE DETAILS</p><h2>What feels right<br/><em>for your trip?</em></h2><p className="step-intro">A starting point for us to understand your travel style and budget.</p>
                <label className="field-label">WHERE WOULD YOU LIKE TO GO?<select value={form.destination} onChange={e=>change("destination",e.target.value)}>{["I'm open to ideas","Maasai Mara","Diani Beach","Nairobi","Lamu","Amboseli","Samburu","Nairobi · Maasai Mara · Diani","Amboseli · Tsavo","Mombasa · Diani · Lamu","Nairobi, Maasai Mara & Diani","Somewhere else in Kenya"].map(x=><option key={x}>{x}</option>)}</select></label>
                <div className="field-row"><label className="field-label">BUDGET PER PERSON<select value={form.budget} onChange={e=>change("budget",e.target.value)}><option value="Under 1000">Under 1,000</option><option value="1000–1500">1,000–1,500</option><option value="1500–3000">1,500–3,000</option><option value="3000–5000">3,000–5,000</option><option value="5000+">5,000+</option><option value="I'd like guidance">I'd like guidance</option></select></label><label className="field-label">CURRENCY<select value={form.currency} onChange={e=>change("currency",e.target.value)}><option>USD</option><option>EUR</option><option>GBP</option><option>KES</option></select></label></div>
                <label className="field-label">ACCOMMODATION STYLE<select value={form.accommodation} onChange={e=>change("accommodation",e.target.value)}><option>A thoughtful mix</option><option>Boutique hotels</option><option>Safari lodges & camps</option><option>Beach resorts</option><option>Private villas</option><option>Comfortable and good value</option><option>Luxury, with the details considered</option></select></label>
              </div>}
              {step === 2 && <div className="planner-step">
                <p className="step-kicker">03 / WHAT YOU LOVE</p><h2>What would make<br/><em>this trip yours?</em></h2><p className="step-intro">Pick as many as you like. We'll use this to guide the places and experiences we suggest.</p>
                <div className="interest-picks">{allInterests.map(x=><button type="button" key={x} onClick={()=>toggleInterest(x)} className={form.interests.includes(x)?"interest-pick active":"interest-pick"}>{form.interests.includes(x)&&<Check size={14}/>} {x}</button>)}</div>
                <label className="field-label">IS THERE A SPECIAL OCCASION?<select value={form.occasion} onChange={e=>change("occasion",e.target.value)}>{occasions.map(x=><option key={x}>{x}</option>)}</select></label>
              </div>}
              {step === 3 && <div className="planner-step">
                <p className="step-kicker">04 / THE LITTLE THINGS</p><h2>Anything else<br/><em>we should know?</em></h2><p className="step-intro">Special touches, accessibility considerations, a surprise, or simply how you like to travel.</p>
                <label className="field-label">SPECIAL REQUESTS <textarea rows={5} value={form.requests} onChange={e=>change("requests",e.target.value)} placeholder="A private airport transfer, a room with an ocean view, a birthday surprise…"/></label>
                <div className="review-strip"><span><CalendarDays size={16}/>{form.startDate} — {form.endDate}</span><span><Users size={16}/>{form.travellers}</span><span><MapPin size={16}/>{form.destination}</span></div>
              </div>}
              {error && <p className="form-error" role="alert">{error}</p>}
              <div className="planner-controls"><button type="button" className="quiet-button" onClick={()=>step===0?window.location.assign("/"):setStep(s=>s-1)}>{step===0?"Cancel":"Back"}</button>{step<3?<button key="continue" type="button" className="button button-clay" onClick={next}>Continue <ArrowRight size={15}/></button>:<button key="create" type="submit" className="button button-clay">Create my trip brief <ArrowUpRight size={15}/></button>}</div>
            </form>
          </> : <div className="trip-result">
            <div className="result-check"><Check size={25}/></div><p className="eyebrow">YOUR FIRST TRIP BRIEF</p><h2>A journey is<br/><em>taking shape.</em></h2><p className="step-intro">Here's a summary of what you've shared. It is ready to discuss with a Kenaura travel specialist.</p>
            <div className="brief-paper"><div className="brief-heading"><span>KENAURA / TRIP NOTES</span><span>01 — PERSONAL BRIEF</span></div><h3>{form.destination === "I'm open to ideas" ? "Your Kenya discovery" : form.destination}</h3><p className="brief-date">{form.startDate} — {form.endDate} · {nights} nights</p><div className="brief-facts"><span><Users size={15}/>{form.travellers}</span><span>{form.currency} {form.budget} / person</span><span>{form.accommodation}</span></div><hr/><b>WHAT YOU'RE LOOKING FOR</b><p>{form.interests.join(" · ") || "Open to suggestions"}</p><b>THE OCCASION</b><p>{form.occasion}</p><b>SPECIAL REQUESTS</b><p>{form.requests || "None shared yet"}</p></div>
            <p className="result-disclaimer">This is an enquiry summary, not a quote or booking. Supplier availability, special requests, final costs and arrangements must be confirmed by a travel specialist.</p>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button button-clay button-wide" onClick={copyBrief}>{copied?<Check size={15}/>:<Copy size={15}/>} {copied?"Copied trip brief":"Copy trip brief"}</button>
            <Link href="/contact" className="result-contact">Continue the conversation <ArrowUpRight size={14}/></Link>
            <button className="quiet-button revise-button" onClick={()=>{setCreated(false);setStep(0)}}>Edit my details</button>
          </div>}
        </section>
      </div>
    </main>
  );
}

function ShieldIcon() { return <span className="shield-mark">✓</span>; }
