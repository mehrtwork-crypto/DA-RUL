import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  fullName: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(7).max(30),
  telegram: z.string().trim().max(80).optional().or(z.literal("")),
  email: z.string().email().max(190).optional().or(z.literal("")),
  kind: z.enum(["general", "course", "service"]),
  subject: z.string().trim().max(160).optional(),
  level: z.string().max(30).optional(),
  formats: z.array(z.enum(["online", "in_person", "group", "private", "consultation"])).max(5).default([]),
  details: z.string().trim().max(3000).optional(),
  website: z.string().max(0).optional(),
  consent: z.literal(true)
});

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "لطفاً اطلاعات ضروری و رضایت ثبت درخواست را بررسی کن." }, { status: 400 });
    }
    const data = parsed.data;
    if (data.website) return NextResponse.json({ ok: true });
    const recent = await prisma.inquiry.findFirst({
      where: { phone: data.phone, createdAt: { gte: new Date(Date.now() - 10 * 60 * 1000) } },
      select: { id: true }
    });
    if (recent) return NextResponse.json({ error: "درخواست مشابهی با این شماره اخیراً ثبت شده است." }, { status: 429 });
    const inquiry = await prisma.inquiry.create({
      data: {
        fullName: data.fullName,
        phone: data.phone,
        telegram: data.telegram || null,
        email: data.email || null,
        kind: data.kind,
        subject: data.subject || null,
        level: data.level || null,
        formats: data.formats,
        details: data.details || null
      },
      select: { id: true, createdAt: true }
    });

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_ADMIN_CHAT_ID;
    if (token && chatId) {
      const message = [
        "درخواست جدید از وب‌سایت",
        `نام: ${data.fullName}`,
        `تلفن: ${data.phone}`,
        `نوع: ${data.kind}`,
        `موضوع: ${data.subject || "—"}`,
        `سطح: ${data.level || "—"}`,
        `شیوه: ${data.formats.join("، ") || "—"}`,
        `توضیحات: ${data.details || "—"}`
      ].join("\n");
      try {
        await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ chat_id: chatId, text: message }),
          cache: "no-store"
        });
      } catch {
        // The inquiry is already safely stored; notification failure must not undo it.
      }
    }
    return NextResponse.json({ ok: true, inquiry }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "ثبت درخواست در حال حاضر ممکن نیست. کمی بعد دوباره تلاش کن." }, { status: 500 });
  }
}
