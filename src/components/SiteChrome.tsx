"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <Link href="/" className="wordmark" onClick={close} aria-label="Kenaura home">kenaura<span>.</span></Link>
      <nav className={open ? "primary-nav is-open" : "primary-nav"} aria-label="Main navigation">
        <Link href="/destinations" onClick={close}>Destinations</Link>
        <Link href="/journeys" onClick={close}>Journeys</Link>
        <Link href="/#how-it-works" onClick={close}>How it works</Link>
        <Link href="/about" onClick={close}>Our approach</Link>
        <Link href="/partners" onClick={close}>For partners</Link>
        <Link href="/plan" className="mobile-plan" onClick={close}>Plan your trip <ArrowUpRight size={15}/></Link>
      </nav>
      <Link href="/plan" className="header-cta">Plan your trip <ArrowUpRight size={15}/></Link>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>
        {open ? <X size={21}/> : <Menu size={21}/>}
      </button>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link href="/" className="wordmark wordmark-light">kenaura<span>.</span></Link>
          <p>Kenya, made personal.</p>
          <span className="footer-note">Thoughtful journeys. A local point of view.</span>
        </div>
        <div className="footer-links">
          <div><small>DISCOVER</small><Link href="/destinations">Destinations</Link><Link href="/journeys">Journeys</Link><Link href="/about">Our approach</Link></div>
          <div><small>CONNECT</small><Link href="/partners">Partner with us</Link><Link href="/contact">Get in touch</Link><span className="footer-coming-soon">Social channels coming soon</span></div>
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Kenaura. All journeys are subject to confirmation.</span><span>MADE WITH CARE IN KENYA <i>✳</i></span></div>
    </footer>
  );
}

export function PageFrame({ children }: { children: ReactNode }) {
  return <><SiteHeader/>{children}<SiteFooter/></>;
}
