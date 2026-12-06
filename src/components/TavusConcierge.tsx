"use client";

import { useState } from "react";
import Link from "next/link";
import "@tavus/embed";
import { ArrowUpRight, Sparkles, X } from "lucide-react";

const deploymentId = process.env.NEXT_PUBLIC_TAVUS_DEPLOYMENT_ID;

export default function TavusConcierge() {
  const [showSample, setShowSample] = useState(false);
  return (
    <section className="amina-section" id="amina">
      <div className="amina-copy">
        <p className="eyebrow">YOUR LOCAL INSIDER</p>
        <h2>Meet Amina.<br/><em>Your Kenya starts here.</em></h2>
        <p>Not sure where to begin? Have a conversation. Tell Amina what you're imagining, and start turning it into a journey.</p>
        <ul><li>Explore places that fit your interests</li><li>Talk through dates, pace and budget</li><li>Capture special requests for our travel team</li></ul>
        <p className="amina-foot"><Sparkles size={14}/> Amina is an AI travel concierge. A travel specialist confirms availability, supplier costs and bookings.</p>
        <Link href="/plan" className="underlined-link">START WITH YOUR TRIP DETAILS <ArrowUpRight size={14}/></Link>
      </div>
      <div className="amina-visual-wrap">
        <div className="amina-live-heading"><span><i/> KENAURA CONCIERGE</span><small>POWERED BY TAVUS</small></div>
        {deploymentId ? (
          <div className="tavus-live-shell">
            <tavus-embed
              deployment-id={deploymentId}
              custom-greeting="Hello, welcome to Kenaura. I'm Amina. What kind of Kenya experience are you dreaming about?"
              conversational-context="You are Amina, Kenaura's warm, knowledgeable AI travel concierge for first-time visitors to Kenya. Ask one question at a time. Discover traveller dates, trip duration, group size, interests, budget, accommodation preferences and special occasion. Help shape a sensible Kenya itinerary. Never invent supplier availability, live prices, flight schedules or confirmed reservations. Capture special requests such as flowers, a celebratory bottle, private dinners or airport transfers as requests only. Clearly state that a human travel specialist must verify availability, additional costs and all bookings. Speak naturally and keep responses clear and welcoming."
              expand-options='{"enabled":true,"aspect":"vertical","max_height":900}'
            />
          </div>
        ) : (
          <div className="amina-preview-stage">
            <div className="amina-portrait"/>
            <div className="amina-preview-overlay">
              <span className="preview-status"><i/> CONCIERGE PREVIEW</span>
              <p>“Tell me what you love, and we'll find your Kenya.”</p>
              <button className="button button-clay" onClick={() => setShowSample(true)}>See how Amina helps <ArrowUpRight size={15}/></button>
              <small>Live video will appear here when your Tavus deployment ID is configured.</small>
            </div>
          </div>
        )}
        <div className="amina-under-note"><span>ONE CONVERSATION. A MORE PERSONAL JOURNEY.</span><span>KENYA, MADE PERSONAL.</span></div>
      </div>
      {showSample && <div className="dialog-backdrop" onClick={() => setShowSample(false)}><div className="sample-dialog" onClick={e => e.stopPropagation()}>
        <button className="dialog-close" onClick={() => setShowSample(false)} aria-label="Close sample conversation"><X size={19}/></button>
        <p className="eyebrow">A SAMPLE CONVERSATION</p><h3>Eric's honeymoon in Watamu</h3>
        <div className="chat-line"><b>AMINA</b><p>What would make this trip especially memorable?</p></div>
        <div className="chat-line chat-guest"><b>ERIC</b><p>It's our honeymoon. Flowers in the bedroom and maybe a bottle of wine.</p></div>
        <div className="chat-line"><b>AMINA</b><p>Lovely. I'll note those as special requests. Our travel specialist will confirm availability and any additional costs. Would you also like a private airport transfer?</p></div>
        <div className="chat-line chat-guest"><b>ERIC</b><p>Yeah.</p></div>
        <div className="chat-line"><b>AMINA</b><p>I've included that in your enquiry too. Our team can follow up with hotel options, flight details and a tailored quote.</p></div>
        <p className="sample-footnote">REQUESTS CAPTURED · DETAILS TO BE CONFIRMED BY A TRAVEL SPECIALIST</p>
      </div></div>}
    </section>
  );
}
