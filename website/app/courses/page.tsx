import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArrowLeft, BookOpen, MessageCircle } from "lucide-react";

const courses = [
  {slug:"a1",level:"A1",title:"آلمانی از نقطه شروع",book:"Starten wir! A1",desc:"آشنایی با تلفظ، ساختار جمله، واژگان پایه و مکالمه‌های روزمره؛ مناسب زبان‌آموزانی که از صفر شروع می‌کنند.",tags:["مقدماتی","بدون پیش‌نیاز"]},
  {slug:"a2",level:"A2",title:"گسترش ارتباط روزمره",book:"Starten wir! A2",desc:"گسترش دایره واژگان، تسلط بیشتر بر دستور زبان و برقراری ارتباط در موقعیت‌های متنوع زندگی روزمره.",tags:["پایه","نیازمند A1"]},
  {slug:"b1",level:"B1",title:"رسیدن به ارتباط مستقل",book:"Starten wir! B1",desc:"بیان تجربه‌ها و دیدگاه‌ها، درک متن و فایل صوتی و آماده‌سازی پایه برای ورود به سطوح بالاتر.",tags:["متوسط","نیازمند A2"]},
  {slug:"b1-plus",level:"B1+",title:"پل ورود به B2",book:"Aspekte neu B1+",desc:"عبور از زبان عمومی به کاربرد دقیق‌تر زبان؛ توسعه واژگان، ساختارهای گرامری و مهارت تحلیل متن.",tags:["متوسط رو به پیشرفته","نیازمند B1"]},
  {slug:"b2",level:"B2",title:"زبان آلمانی در سطح پیشرفته",book:"Aspekte neu B2",desc:"درک متون پیچیده، شرکت در بحث‌ها، استدلال، نگارش منسجم و تقویت هر چهار مهارت.",tags:["پیشرفته","نیازمند B1+"]},
  {slug:"b2-c1",level:"B2–C1",title:"دقت و انعطاف در زبان",book:"Aspekte neu و منابع تکمیلی",desc:"تحلیل متون دشوار، استفاده از ساختارهای پیچیده و توسعه مهارت گفتاری و نوشتاری پیشرفته.",tags:["پیشرفته","ارزیابی ورودی"]},
  {slug:"grammar",level:"GRAMMATIK",title:"دوره تخصصی گرامر",book:"Übungsgrammatik Mittelstufe",desc:"آموزش ساختارها، استثناها و کاربرد دستور زبان در Schreiben و Sprechen همراه با تمرین هدفمند.",tags:["مهارتی","همه سطوح متناسب با دوره"]},
  {slug:"vocabulary",level:"WORTSCHATZ",title:"واژگان و ترکیب‌های کاربردی",book:"منابع موضوعی و متناسب با سطح",desc:"Redemittel، ترکیب‌های اسمی و فعلی، مترادف و متضاد، Wortbildung و Nominalisierung.",tags:["مهارتی","A2 تا C1"]},
  {slug:"speaking",level:"SPRECHEN",title:"کارگاه مکالمه",book:"موضوعات و منابع سطح‌بندی‌شده",desc:"مکالمه موضوعی، بیان نظر و استدلال، بحث گروهی، اصلاح خطاها و افزایش روانی گفتار.",tags:["مهارتی","سطح‌بندی ورودی"]},
  {slug:"exam",level:"PRÜFUNG",title:"آمادگی آزمون‌های بین‌المللی",book:"نمونه آزمون و منابع رسمی",desc:"آمادگی مهارت‌محور برای Goethe، ÖSD، telc و ECL؛ مدیریت زمان، شبیه‌سازی و تحلیل پاسخ‌ها.",tags:["آزمون‌محور","سطح و آزمون مشخص شود"]},
  {slug:"skills",level:"4 FERTIGKEITEN",title:"دوره‌های تک‌مهارتی",book:"منابع متناسب با مهارت",desc:"تمرکز مستقل بر Lesen، Hören، Schreiben یا Sprechen بر اساس نیاز زبان‌آموز.",tags:["خصوصی یا گروهی","با ارزیابی نیاز"]},
];

export default function CoursesPage() {
 return <><SiteHeader/><main className="inner-page">
  <div className="page-hero"><span className="kicker">UNSER KURSANGEBOT</span><h1>یادگیری زبان، <em>با مسیر روشن</em></h1><p>از اولین قدم‌های A1 تا مهارت‌های پیشرفته؛ دوره را بر اساس سطح، هدف و زمان خودت انتخاب کن.</p></div>
  <div className="catalog-grid">{courses.map(c=><article className="catalog-card" key={c.slug}><div className="catalog-level">{c.level}</div><h2>{c.title}</h2><div className="catalog-book"><BookOpen size={15}/>{c.book}</div><p>{c.desc}</p><div className="tag-row">{c.tags.map(t=><span key={t}>{t}</span>)}</div><a className="text-link" href={`/courses/${c.slug}`}>جزئیات دوره <ArrowLeft size={15}/></a></article>)}</div>
  <div className="inline-cta"><div><h2>برای انتخاب دوره مطمئن نیستی؟</h2><p>با تعیین سطح یا یک گفت‌وگوی کوتاه، نقطه شروع مناسب را پیدا کن.</p></div><a className="button-primary" href="/placement">تعیین سطح <ArrowLeft size={16}/></a></div>
 </main><SiteFooter/></>;
}
