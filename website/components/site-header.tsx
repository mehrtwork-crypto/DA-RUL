"use client";

import { useState } from "react";
import { Menu, X, ArrowLeft } from "lucide-react";

const links = [
  ["صفحه اصلی", "/"],
  ["دوره‌های آموزشی", "/courses"],
  ["خدمات مشاوره", "/services"],
  ["درباره مدرس", "/about"],
  ["وبلاگ", "/blog"],
  ["تعیین سطح", "/placement"],
  ["تماس", "/contact"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="brand" href="/"><span className="brand-mark">م</span><span><strong>MEHRNUSH</strong><small>DEUTSCH · DEIN WEG NACH VORN</small></span></a>
      <nav className="desktop-nav" aria-label="ناوبری اصلی">{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
      <a className="nav-cta" href="https://t.me/Admiin-mt" target="_blank" rel="noreferrer">شروع گفتگو <ArrowLeft size={16}/></a>
      <button className="mobile-menu-button" onClick={() => setOpen(!open)} aria-label={open ? "بستن منو" : "باز کردن منو"}>{open ? <X/> : <Menu/>}</button>
      {open && <nav className="mobile-nav">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}</nav>}
    </header>
  );
}
