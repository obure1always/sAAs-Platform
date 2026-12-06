"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight, Compass } from "lucide-react";
import { PageFrame } from "./SiteChrome";
import TavusConcierge from "./TavusConcierge";

const img = (id: string, width = 1800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=88`;

const destinations = [
  { name: "Maasai Mara", type: "Wildlife & wilderness", tag: "THE WILD", image: "photo-1516426122078-c23e76319801", className: "destination-large" },
  { name: "Diani Beach", type: "Coastal escapes", tag: "THE COAST", image: "photo-1500375592092-40eb2168fd21", className: "" },
  { name: "Nairobi", type: "City, food & culture", tag: "THE CITY", image: "photo-1516026672322-bc52d61a55d5", className: "" },
  { name: "Lamu", type: "Heritage & slow living", tag: "THE ISLANDS", image: "photo-1519046904884-53103b34b206", className: "" },
];

export default function KenauraHome() {
  return (
    <PageFrame>
      <main>
        <section className="home-hero">
          <div className="hero-image" style={{backgroundImage:`linear-gradient(90deg,rgba(12,31,24,.78),rgba(12,31,24,.18) 74%),url(${img("photo-1516426122078-c23e76319801")})`}}/>
          <div className="hero-content">
            <p className="eyebrow eyebrow-light">KENYA, THROUGH YOUR EYES</p>
            <h1>Your Kenya.<br/><em>Your kind of</em><br/>adventure.</h1>
            <p className="hero-description">From the first game drive to a slow afternoon beside the Indian Ocean, discover a journey shaped around you.</p>
            <div className="hero-actions"><Link href="/plan" className="button button-clay">Start planning <ArrowUpRight size={16}/></Link><Link href="/destinations" className="text-link text-link-light">Explore Kenya <ArrowDown size={15}/></Link></div>
          </div>
          <div className="hero-side-note"><span>01 — 04</span><span>FROM SAVANNAH TO SEA</span></div>
          <div className="hero-caption"><span>MAASAI MARA · KENYA</span><span>THE JOURNEY IS YOURS TO SHAPE</span></div>
        </section>

        <section className="intro-band section-pad">
          <p className="eyebrow dark-eyebrow">NOT JUST A PLACE TO VISIT</p>
          <h2>A feeling you'll<br/><em>take home.</em></h2>
          <div className="intro-copy"><p>Kenya is wild, generous, vibrant and full of beautiful contrasts. Kenaura brings its many sides together into one considered journey — built around what matters to you.</p><Link href="/about" className="underlined-link">THE KENAURA APPROACH <ArrowUpRight size={14}/></Link></div>
        </section>

        <section className="discover-section section-pad" id="discover">
          <div className="section-heading"><div><p className="eyebrow dark-eyebrow">A COUNTRY OF CONTRASTS</p><h2>Find your kind<br/><em>of Kenya.</em></h2></div><p>Four ways in. Countless ways<br/>to make it yours.</p></div>
          <div className="destination-grid">
            {destinations.map((d, i) => <Link href={`/plan?destination=${encodeURIComponent(d.name)}`} key={d.name} className={`destination-tile tile-${i} ${d.className}`} style={{backgroundImage:`linear-gradient(0deg,rgba(9,27,20,.72),transparent 68%),linear-gradient(180deg,rgba(9,27,20,.19),transparent 36%),url(${img(d.image,1200)})`}}>
              <span className="tile-tag">{d.tag}</span><span className="tile-copy"><strong>{d.name}</strong><small>{d.type}</small></span><span className="tile-arrow"><ArrowUpRight size={17}/></span>
            </Link>)}
          </div>
          <div className="section-footnote"><span>01 — 04 / DESTINATIONS</span><Link href="/destinations">EXPLORE ALL DESTINATIONS <ArrowUpRight size={13}/></Link></div>
        </section>

        <section className="journey-feature">
          <div className="journey-feature-image" style={{backgroundImage:`url(${img("photo-1519659528534-7fd733a832a0")})`}}><span>THE KENYA DISCOVERY</span></div>
          <div className="journey-feature-copy"><p className="eyebrow">A JOURNEY, NOT A PACKAGE</p><h2>Not another<br/>off-the-shelf<br/><em>holiday.</em></h2><p>Tell us what you love, how you like to travel and what you'd like to spend. We'll help bring together a journey that feels entirely yours.</p>
            <div className="route-list"><div><b>01</b><span>Nairobi</span><small>Days 1–2 · City, food & culture</small></div><div><b>02</b><span>Maasai Mara</span><small>Days 3–5 · Wildlife & wilderness</small></div><div><b>03</b><span>Diani Beach</span><small>Days 6–8 · Coast & slow days</small></div></div>
            <p className="micro-note">ILLUSTRATIVE 8-DAY JOURNEY · SUBJECT TO AVAILABILITY</p><Link href="/journeys" className="button button-light">Explore this journey <ArrowUpRight size={15}/></Link>
          </div>
        </section>

        <TavusConcierge/>

        <section className="how-section section-pad" id="how-it-works">
          <div className="section-heading"><div><p className="eyebrow dark-eyebrow">SIMPLE BY DESIGN</p><h2>Three steps to<br/><em>somewhere special.</em></h2></div><p>From the first idea to the<br/>moment you arrive.</p></div>
          <div className="steps-row"><article><span>01</span><h3>Tell us what<br/>you love.</h3><p>Share your dates, interests, travel style and budget. Start with a feeling — we'll help with the details.</p></article><article><span>02</span><h3>We shape<br/>your journey.</h3><p>Explore thoughtful recommendations for places to stay, experiences and the little touches in between.</p></article><article><span>03</span><h3>Experience<br/>Kenya.</h3><p>Our travel specialists help coordinate the details, so you can be present for the moments that matter.</p></article></div>
        </section>

        <section className="local-knowledge">
          <div className="local-copy"><p className="eyebrow">THE DIFFERENCE IS IN THE DETAILS</p><h2>A thoughtful plan.<br/><em>A local point of view.</em></h2><p>Kenya rewards curiosity. The right guide, a well-timed transfer or a night in the right place can change the whole feel of a trip. We bring those details into focus.</p><Link href="/about" className="underlined-link underlined-light">WHY TRAVEL WITH KENAURA <ArrowUpRight size={14}/></Link></div>
          <div className="local-images"><div className="local-image-main" style={{backgroundImage:`url(${img("photo-1530789253388-582c481c54b0",1000)})`}}/><div className="local-image-small" style={{backgroundImage:`url(${img("photo-1530789253388-582c481c54b0",700)})`}}/><span className="local-stamp"><Compass size={20}/><small>MADE FOR<br/>YOUR KIND<br/>OF KENYA</small></span></div>
        </section>

        <section className="partner-band section-pad" id="partners"><div className="partner-band-image" style={{backgroundImage:`url(${img("photo-1518837695005-2083093ee35b",1200)})`}}/><div><p className="eyebrow">FOR KENYA'S HOSPITALITY COMMUNITY</p><h2>Good experiences<br/>deserve to be<br/><em>discovered.</em></h2><p>We connect hotels, lodges, tour operators and experience creators with travellers looking for something more personal.</p><Link href="/partners" className="button button-light">Become a Kenaura partner <ArrowUpRight size={15}/></Link></div></section>

        <section className="closing-cta"><p className="eyebrow eyebrow-light">THE FIRST STEP IS A CONVERSATION</p><h2>Kenya is calling.<br/><em>Let's make it yours.</em></h2><Link href="/plan" className="button button-clay">Plan your journey <ArrowUpRight size={16}/></Link></section>
      </main>
    </PageFrame>
  );
}
