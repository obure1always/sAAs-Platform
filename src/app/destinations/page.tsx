import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageFrame } from "@/components/SiteChrome";

const img=(id:string)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=1500&q=88`;
const places=[
 {name:"Maasai Mara",region:"South-west Kenya",type:"Wildlife & wilderness",text:"Open plains, extraordinary wildlife and the quiet anticipation of a day on safari.",image:"photo-1516426122078-c23e76319801",best:"Safari · Big skies · Wildlife"},
 {name:"Diani Beach",region:"South coast",type:"Coastal escapes",text:"White sands, warm water and the gentle rhythm of the Indian Ocean.",image:"photo-1500375592092-40eb2168fd21",best:"Beach time · Water experiences · Slow days"},
 {name:"Nairobi",region:"The capital",type:"City, food & culture",text:"A city of contrasts: creative energy, layered history, great food and nature close by.",image:"photo-1516026672322-bc52d61a55d5",best:"Food · Art · Culture · City breaks"},
 {name:"Lamu",region:"Northern coast",type:"Heritage & slow living",text:"Swahili architecture, dhow-filled horizons and days that invite you to slow down.",image:"photo-1519046904884-53103b34b206",best:"Heritage · Sailing · Slow travel"},
 {name:"Amboseli",region:"South-east Kenya",type:"Elephants & open horizons",text:"A remarkable landscape beneath Kilimanjaro, known for elephant herds and expansive views.",image:"photo-1534177616072-ef7dc120449d",best:"Wildlife · Photography · Landscapes"},
 {name:"Samburu",region:"Northern Kenya",type:"Wild, rugged & distinctive",text:"A striking northern landscape with a distinctive sense of place and rich wildlife encounters.",image:"photo-1549366021-9f761d450615",best:"Remote stays · Wildlife · Culture"},
];
export default function DestinationsPage(){return <PageFrame><main className="subpage">
  <section className="subpage-hero destinations-hero" style={{backgroundImage:`linear-gradient(90deg,rgba(12,31,24,.82),rgba(12,31,24,.22)),url(${img("photo-1530789253388-582c481c54b0")})`}}><p className="eyebrow eyebrow-light">EXPLORE KENYA</p><h1>One country.<br/><em>So many ways</em><br/>to feel it.</h1><p>From wild frontiers to the coast's quieter corners, find the places that speak to you.</p><Link href="/plan" className="button button-clay">Plan around a place <ArrowUpRight size={15}/></Link></section>
  <section className="subpage-intro"><p className="eyebrow dark-eyebrow">THE COUNTRY, IN CHAPTERS</p><h2>Every place has<br/><em>its own rhythm.</em></h2><p>These are a few starting points, not a checklist. We'll help you discover how they fit together — or where to linger longer.</p></section>
  <section className="destination-list">{places.map((p,i)=><article className={`destination-row ${i%2===1?"reverse":""}`} key={p.name}><div className="destination-row-image" style={{backgroundImage:`url(${img(p.image)})`}}><span>0{i+1} / KENAURA PLACES</span></div><div className="destination-row-copy"><p className="eyebrow">{p.region.toUpperCase()}</p><h2>{p.name}</h2><h3>{p.type}</h3><p>{p.text}</p><small>{p.best}</small><Link href={`/plan?destination=${encodeURIComponent(p.name)}`} className="underlined-link">PLAN A TRIP HERE <ArrowUpRight size={14}/></Link></div></article>)}</section>
  <section className="subpage-bottom-cta"><p className="eyebrow eyebrow-light">NOT SURE WHERE TO START?</p><h2>Tell us what you love.<br/><em>We'll find your Kenya.</em></h2><Link href="/plan" className="button button-clay">Start planning <ArrowUpRight size={15}/></Link></section>
</main></PageFrame>}
