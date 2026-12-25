"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  Languages,
  MessageCircle,
  MoveUpLeft,
  Plane,
} from "lucide-react";

const courses = [
  { level: "A1", title: "شروع آلمانی از صفر", book: "Starten wir! A1", detail: "پایه‌سازی تلفظ، واژگان، گرامر و مکالمه روزمره." },
  { level: "A2", title: "ارتباط در موقعیت‌های روزمره", book: "Starten wir! A2", detail: "گسترش دایره واژگان و ساختارهای کاربردی زبان." },
  { level: "B1", title: "استقلال در مکالمه", book: "Starten wir! B1", detail: "بیان تجربه، نظر و درک متون و گفت‌وگوها." },
  { level: "B1+", title: "پل ورود به سطح پیشرفته", book: "Aspekte neu B1+", detail: "دقت زبانی، واژگان گسترده و ساختارهای پیچیده‌تر." },
  { level: "B2", title: "آلمانی برای اهداف جدی‌تر", book: "Aspekte neu B2", detail: "بحث، استدلال، نگارش منسجم و درک متون پیچیده." },
  { level: "B2–C1", title: "تسلط و ظرافت زبانی", book: "Aspekte neu / منابع تکمیلی", detail: "تحلیل متن و تقویت بیان و نوشتار پیشرفته." },
];

const services = [
  { icon: GraduationCap, title: "مشاوره تحصیلی آلمان", text: "بررسی سوابق، اهداف و مسیرهای احتمالی ادامه تحصیل." },
  { icon: Plane, title: "مسیر Ausbildung", text: "شناخت الزامات زبانی، مدارک و مراحل آماده‌سازی." },
  { icon: BookOpen, title: "رزومه و انگیزه‌نامه", text: "تنظیم و ویرایش Lebenslauf و Motivationsschreiben." },
  { icon: Languages, title: "آمادگی آزمون", text: "تمرین هدفمند برای Goethe، ÖSD، telc و ECL." },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="site-header">
        <a className="brand" href="#" aria-label="صفحه اصلی">
          <span className="brand-mark">م</span>
          <span><strong>MEHRNUSH</strong><small>DEUTSCH · DEIN WEG NACH VORN</small></span>
        </a>
        <nav className="desktop-nav" aria-label="ناوبری اصلی">
          <a href="#courses">دوره‌ها</a><a href="#method">روش آموزش</a><a href="#services">مشاوره آلمان</a><a href="#contact">ارتباط</a>
        </nav>
        <a className="nav-cta" href="https://t.me/Admiin-mt" target="_blank" rel="noreferrer">شروع گفتگو <ArrowLeft size={16}/></a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="eyebrow">
            <span className="flag"><i/><i/><i/></span> DEUTSCH LERNEN · ZUKUNFT GESTALTEN
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .12 }}>
            از اولین کلمه آلمانی تا <em>ساختن آینده‌ای</em> در آلمان
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .24 }}>
            یادگیری اصولی زبان آلمانی، آمادگی آزمون‌های بین‌المللی و همراهی در مسیر تحصیل و مهاجرت به آلمان.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .36 }}>
            <a className="button-primary" href="#courses">مشاهده دوره‌ها <ArrowLeft size={17}/></a>
            <a className="button-secondary" href="#contact">دریافت مشاوره</a>
          </motion.div>
          <div className="hero-footnote"><span className="pulse-dot"/> مسیر آموزشی متناسب با هدف و سطح تو</div>
        </div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: .94, x: -18 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: .9, delay: .2 }}>
          <div className="art-grid"/>
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="floating-card card-top"><span>DE</span><strong>Guten Tag!</strong><small>هر مسیر با یک کلمه شروع می‌شود.</small></div>
          <div className="book-stack">
            <div className="book book-back"><span>ASPEKTE</span><b>neu</b><small>B2</small></div>
            <div className="book book-front"><span>STARTEN WIR!</span><b>A1</b><small>DEUTSCH ALS FREMDSPRACHE</small></div>
          </div>
          <div className="floating-card card-bottom"><span className="card-red">01 — 06</span><strong>A1 bis C1</strong><small>یک مسیر، قدم‌به‌قدم</small></div>
          <div className="german-cross"><i/><i/><i/></div>
        </motion.div>
      </section>

      <section className="intro-strip" id="method">
        <span>SPRACHE</span><b>+</b><span>STRUKTUR</span><b>+</b><span>PERSPEKTIVE</span><b className="strip-end">=</b><strong>DEIN NÄCHSTER SCHRITT</strong>
      </section>

      <section className="section courses-section" id="courses">
        <div className="section-heading"><div><span className="kicker">LERN DEUTSCH MIT PLAN</span><h2>دوره‌هایی برای <em>هر مرحله</em> از مسیر تو</h2></div><p>از پایه تا پیشرفته؛ با منابع آموزشی معتبر و تمرکز بر مهارت‌هایی که واقعاً به آن‌ها نیاز داری.</p></div>
        <div className="course-grid">
          {courses.map((course, index) => <motion.article key={course.level} className="course-card" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .07 }}>
            <div className="course-top"><span>LEVEL</span><strong>{course.level}</strong></div><h3>{course.title}</h3><span className="course-book">{course.book}</span><p>{course.detail}</p><a href="#contact" aria-label={`درخواست اطلاعات دوره ${course.level}`}>اطلاعات و ثبت درخواست <ArrowLeft size={16}/></a>
          </motion.article>)}
        </div>
      </section>

      <section className="section service-section" id="services">
        <div className="section-heading"><div><span className="kicker">BEYOND LANGUAGE</span><h2>برای آلمان فقط زبان یاد نگیر؛<br/><em>مسیرت را هم بشناس.</em></h2></div><p>برای انتخاب آگاهانه‌تر مسیر تحصیل، آموزش حرفه‌ای یا آماده‌سازی مدارک، خدمات مشاوره و پشتیبانی در دسترس توست.</p></div>
        <div className="service-grid">{services.map((service, index) => <motion.article key={service.title} className="service-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }}><service.icon size={25}/><h3>{service.title}</h3><p>{service.text}</p><a href="#contact">بیشتر بدانید <MoveUpLeft size={15}/></a></motion.article>)}</div>
      </section>

      <section className="contact-band" id="contact"><div><span className="kicker">DEIN WEG BEGINNT HIER</span><h2>قدم بعدی را با <em>اطمینان</em> بردار.</h2><p>برای انتخاب دوره یا بررسی مسیر مناسب خودت، پیام بده.</p></div><div className="contact-actions"><a className="button-primary" href="https://t.me/Admiin-mt" target="_blank" rel="noreferrer"><MessageCircle size={17}/> مشاوره در تلگرام</a><a className="button-secondary light" href="tel:09335366280">تماس: 09335366280</a></div></section>

      <footer><a className="brand footer-brand" href="#"><span className="brand-mark">م</span><span><strong>MEHRNUSH DEUTSCH</strong><small>آموزش زبان آلمانی و مشاوره مسیر آلمان</small></span></a><span>© {new Date().getFullYear()} Mehrnush Tavakoli. All rights reserved.</span><a href="https://t.me/Admiin-mt" target="_blank" rel="noreferrer">Telegram <ArrowLeft size={14}/></a></footer>
    </main>
  );
}
