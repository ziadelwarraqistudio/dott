"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

const demoLink = "mailto:hello@dott.com?subject=Book%20a%20DOTT%20walkthrough";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [announcementOpen, setAnnouncementOpen] = useState(true);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 12);
    const closeMenus = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setMenuOpen(false); setProductOpen(false); setSolutionsOpen(false); }
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("keydown", closeMenus);
    return () => { window.removeEventListener("scroll", updateScroll); window.removeEventListener("keydown", closeMenus); };
  }, []);

  function closeNavigation() { setMenuOpen(false); setProductOpen(false); setSolutionsOpen(false); }
  return <><header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
    <div className="nav-inner">
      <Link className="brand" href="/#home" aria-label="DOTT home" onClick={closeNavigation}><Image src="/dott-logo.png" alt="DOTT" width={1120} height={282} priority /></Link>
      <button className={`menu-toggle${menuOpen ? " is-open" : ""}`} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}><span/><span/><span/></button>
      <div className={`nav-panel${menuOpen ? " nav-panel-open" : ""}`}>
        <nav id="primary-navigation" className="main-nav" aria-label="Main navigation">
          <div className="nav-dropdown-wrap">
            <button className={productOpen ? "active" : ""} aria-expanded={productOpen} aria-haspopup="true" onClick={() => { setProductOpen(!productOpen); setSolutionsOpen(false); }}>Product <span className="chevron">⌄</span></button>
            {productOpen && <div className="solutions-dropdown"><a href="#product" onClick={closeNavigation}><b>Workspace overview</b><small>Review key financial metrics together</small></a><a href="#modules" onClick={closeNavigation}><b>Transactions</b><small>Find and review recent activity</small></a><Link href="/dashboard" onClick={closeNavigation}><b>Workspace preview</b><small>Explore the sample dashboard</small></Link></div>}
          </div>
          <div className="nav-dropdown-wrap">
            <button className={solutionsOpen ? "active" : ""} aria-expanded={solutionsOpen} aria-haspopup="true" onClick={() => { setSolutionsOpen(!solutionsOpen); setProductOpen(false); }}>Who it’s for <span className="chevron">⌄</span></button>
            {solutionsOpen && <div className="solutions-dropdown solutions-dropdown-compact"><a href="#teams" onClick={closeNavigation}>Accounting firms</a><a href="#teams" onClick={closeNavigation}>Growing businesses</a></div>}
          </div>
          <a href="#modules" onClick={closeNavigation}>Features</a>
        </nav>
        <div className="nav-actions"><Link className="login-button" href="/login" onClick={closeNavigation}>Workspace</Link><Link className="nav-open-app" href="/dashboard" onClick={closeNavigation}>Explore preview <span aria-hidden="true">↗</span></Link><a className="button button-primary nav-cta" href={demoLink} onClick={closeNavigation}>Book a walkthrough <span aria-hidden="true">↗</span></a></div>
      </div>
    </div>
  </header>{announcementOpen && <aside className="announcement-bar"><span className="announcement-tag">PREVIEW</span><span>Take a closer look at the DOTT workspace</span><Link href="/dashboard">Explore the preview <span aria-hidden="true">→</span></Link><button type="button" aria-label="Dismiss announcement" onClick={() => setAnnouncementOpen(false)}>×</button></aside>}</>;
}

export function DemoLink({ className = "", children }: { className?: string; children: ReactNode }) {
  return <a className={className} href={demoLink}>{children}</a>;
}
