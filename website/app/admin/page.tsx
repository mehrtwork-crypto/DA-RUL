import { prisma } from "@/lib/prisma";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import type { Inquiry } from "@prisma/client";

export const dynamic = "force-dynamic";

const statusLabels: Record<string, string> = {
  NEW: "جدید", REVIEWING: "در حال بررسی", CONTACTED: "تماس گرفته شد",
  ENROLLED: "ثبت‌نام‌شده", COMPLETED: "تکمیل‌شده", CANCELLED: "لغوشده"
};

export default async function AdminPage() {
  let inquiries: Inquiry[] = [];
  let databaseError = false;
  try {
    inquiries = await prisma.inquiry.findMany({ orderBy: { createdAt: "desc" }, take: 150 });
  } catch {
    databaseError = true;
  }
  return <><SiteHeader/><main className="inner-page admin-page">
    <div className="page-hero"><span className="kicker">PRIVATE WORKSPACE</span><h1>پنل <em>مدیریت درخواست‌ها</em></h1><p>درخواست‌های دوره‌ها و مشاوره را مشاهده و وضعیت پیگیری آن‌ها را مدیریت کن.</p></div>
    {databaseError ? <div className="content-panel"><h2>دیتابیس هنوز متصل نشده است.</h2><p>متغیر DATABASE_URL را در محیط اجرا تنظیم و migration را اجرا کن.</p></div> : <>
      <div className="admin-stats"><div><strong>{inquiries.length}</strong><span>کل درخواست‌ها</span></div><div><strong>{inquiries.filter(x=>x.status==="NEW").length}</strong><span>درخواست جدید</span></div><div><strong>{inquiries.filter(x=>x.status==="ENROLLED").length}</strong><span>ثبت‌نام‌شده</span></div></div>
      <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>نام و تماس</th><th>موضوع</th><th>سطح / شیوه</th><th>تاریخ</th><th>وضعیت</th></tr></thead><tbody>
      {inquiries.map(item=><tr key={item.id}><td><strong>{item.fullName}</strong><small>{item.phone}</small>{item.telegram&&<small>{item.telegram}</small>}</td><td>{item.subject||item.kind}<small>{item.email||""}</small></td><td>{item.level||"—"}<small>{item.formats.join("، ")}</small></td><td>{new Intl.DateTimeFormat("fa-IR",{dateStyle:"medium",timeStyle:"short"}).format(item.createdAt)}</td><td><form action="/api/admin/status" method="post"><input type="hidden" name="id" value={item.id}/><select name="status" defaultValue={item.status} aria-label="وضعیت درخواست">{Object.entries(statusLabels).map(([v,l])=><option key={v} value={v}>{l}</option>)}</select><button type="submit">ذخیره</button></form></td></tr>)}
      {inquiries.length===0&&<tr><td colSpan={5}>هنوز درخواستی ثبت نشده است.</td></tr>}
      </tbody></table></div>
    </>}
  </main><SiteFooter/></>;
}
