import { ArrowLeft } from "lucide-react";
export function SiteFooter(){return <footer className="site-footer">
<a className="brand footer-brand" href="/"><span className="brand-mark">م</span><span><strong>MEHRNUSH DEUTSCH</strong><small>آموزش زبان آلمانی و مشاوره مسیر آلمان</small></span></a>
<div className="footer-links"><a href="/courses">دوره‌ها</a><a href="/services">مشاوره</a><a href="/blog">مقالات</a><a href="/faq">پرسش‌های متداول</a><a href="/placement">تعیین سطح</a><a href="/contact">تماس</a><a href="/privacy">حریم خصوصی</a></div>
<a className="footer-telegram" href="https://t.me/Admiin-mt" target="_blank" rel="noreferrer">تلگرام <ArrowLeft size={14}/></a>
<span className="copyright">© {new Date().getFullYear()} Mehrnush Tavakoli</span>
</footer>}
