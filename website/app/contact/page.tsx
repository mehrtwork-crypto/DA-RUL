"use client";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MessageCircle, Phone, Send, CheckCircle2 } from "lucide-react";

function ContactForm() {
  const params = useSearchParams();
  const [form, setForm] = useState({
    fullName: "", phone: "", telegram: "", email: "",
    kind: params.get("course") ? "course" : params.get("service") ? "service" : "general",
    subject: params.get("course") || params.get("service") || "",
    level: "", formats: [] as string[], details: "", consent: false, website: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const set = (key: string, value: string | boolean) => setForm(p => ({ ...p, [key]: value }));
  const toggle = (v: string) => setForm(p => ({ ...p, formats: p.formats.includes(v) ? p.formats.filter(x => x !== v) : [...p.formats, v] }));

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setError(""); setSuccess(false);
    if (!form.consent) { setError("برای ثبت درخواست، رضایت خود را تأیید کن."); return; }
    setLoading(true);
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify(form)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "ثبت درخواست انجام نشد.");
      setSuccess(true);
      setForm(p => ({ ...p, fullName: "", phone: "", telegram: "", email: "", details: "", consent: false }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "خطای نامشخص");
    } finally { setLoading(false); }
  }

  return <><SiteHeader/><main className="inner-page">
    <div className="page-hero"><span className="kicker">KONTAKT</span><h1>از اینجا <em>شروع کنیم.</em></h1><p>برای دریافت اطلاعات دوره‌ها یا خدمات مشاوره، درخواستت را ثبت کن یا مستقیم پیام بده.</p></div>
    <div className="contact-layout"><form className="request-form" onSubmit={submit}>
      <h2>فرم درخواست</h2><p className="note">اطلاعات فرم برای پیگیری درخواستت ذخیره می‌شود. فقط اطلاعات ضروری را وارد کن.</p>
      <div className="form-grid">
        <label>نام و نام خانوادگی *<input required minLength={2} maxLength={120} value={form.fullName} onChange={e=>set("fullName",e.target.value)} placeholder="نام شما"/></label>
        <label>شماره تماس *<input required minLength={7} maxLength={30} value={form.phone} onChange={e=>set("phone",e.target.value)} placeholder="09..."/></label>
        <label>آیدی تلگرام<input maxLength={80} value={form.telegram} onChange={e=>set("telegram",e.target.value)} placeholder="@username"/></label>
        <label>ایمیل<input type="email" value={form.email} onChange={e=>set("email",e.target.value)} placeholder="name@example.com"/></label>
        <label>نوع درخواست<select value={form.kind} onChange={e=>set("kind",e.target.value)}><option value="general">درخواست عمومی</option><option value="course">دوره آموزشی</option><option value="service">خدمات مشاوره</option></select></label>
        <label>نام دوره یا خدمت<input value={form.subject} onChange={e=>set("subject",e.target.value)} placeholder="مثلاً B2 یا Ausbildung"/></label>
        <label>سطح فعلی زبان<select value={form.level} onChange={e=>set("level",e.target.value)}><option value="">انتخاب سطح</option>{["A1","A2","B1","B1+","B2","C1","بدون پیش‌زمینه","مطمئن نیستم"].map(x=><option key={x}>{x}</option>)}</select></label>
      </div>
      <fieldset><legend>شیوه برگزاری یا دریافت خدمت</legend><div className="choice-row">{[["online","آنلاین"],["in_person","حضوری"],["group","گروهی"],["private","خصوصی"],["consultation","نیازمند مشاوره"]].map(([v,l])=><label key={v} className="choice"><input type="checkbox" checked={form.formats.includes(v)} onChange={()=>toggle(v)}/>{l}</label>)}</div></fieldset>
      <label>توضیحات تکمیلی<textarea rows={4} maxLength={3000} value={form.details} onChange={e=>set("details",e.target.value)} placeholder="هدفت یا پرسشت را بنویس..."/></label>
      <label className="honeypot" aria-hidden="true">وب‌سایت<input tabIndex={-1} autoComplete="off" value={form.website} onChange={e=>set("website",e.target.value)}/></label>
      <label className="consent-row"><input type="checkbox" checked={form.consent} onChange={e=>set("consent",e.target.checked)}/>با ذخیره اطلاعات واردشده برای پاسخ‌گویی به این درخواست موافقم.</label>
      {error&&<p className="form-error">{error}</p>}
      {success&&<p className="success-message"><CheckCircle2 size={17}/> درخواستت با موفقیت ثبت شد. برای هماهنگی‌های بعدی با تو تماس گرفته می‌شود.</p>}
      <button className="button-primary form-submit" type="submit" disabled={loading}>{loading?"در حال ثبت...":"ثبت درخواست"} <Send size={16}/></button>
    </form>
    <aside className="contact-direct"><h2>ارتباط مستقیم</h2><p>اگر ترجیح می‌دهی، مستقیم از راه‌های زیر ارتباط بگیر.</p><a href="https://t.me/Admiin-mt" target="_blank" rel="noreferrer"><MessageCircle/>@Admiin-mt</a><a href="tel:09335366280"><Phone/>09335366280</a><p className="note">درخواست‌های ثبت‌شده در پنل مدیریت قابل پیگیری هستند.</p></aside></div>
  </main><SiteFooter/></>;
}
export default function Contact(){return <Suspense fallback={<div className="inner-page">در حال بارگذاری…</div>}><ContactForm/></Suspense>}
