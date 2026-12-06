import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MessageCircle } from "lucide-react";
import { PageFrame } from "@/components/SiteChrome";
import EnquiryForm from "@/components/EnquiryForm";
export default function ContactPage(){return <PageFrame><main className="contact-page">
  <div className="contact-left"><Link href="/" className="back-home"><ArrowLeft size={15}/> Back to Kenaura</Link><p className="eyebrow">WE'RE LISTENING</p><h1>Every good<br/><em>journey starts</em><br/>somewhere.</h1><p>Have a question, a trip in mind or an idea to share? Tell us a little about it.</p><div className="contact-note"><MessageCircle size={19}/><span><b>Prefer to start with Amina?</b><br/>Explore the AI concierge on our home page, then bring your trip brief to a travel specialist.</span></div><Link href="/#amina" className="underlined-link">MEET AMINA <ArrowUpRight size={14}/></Link></div>
  <div className="contact-right"><p className="eyebrow dark-eyebrow">SEND AN ENQUIRY</p><h2>What can we<br/><em>help you with?</em></h2><EnquiryForm mode="contact"/></div>
</main></PageFrame>}
