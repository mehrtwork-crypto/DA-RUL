import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const inquiries = await prisma.inquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: 150
    });
    return NextResponse.json({ inquiries });
  } catch {
    return NextResponse.json({ error: "اتصال دیتابیس برقرار نیست." }, { status: 503 });
  }
}

const updateSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["NEW", "REVIEWING", "CONTACTED", "ENROLLED", "COMPLETED", "CANCELLED"])
});

export async function PATCH(request: Request) {
  const parsed = updateSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "اطلاعات نامعتبر است." }, { status: 400 });
  try {
    const inquiry = await prisma.inquiry.update({
      where: { id: parsed.data.id },
      data: { status: parsed.data.status }
    });
    return NextResponse.json({ ok: true, inquiry });
  } catch {
    return NextResponse.json({ error: "به‌روزرسانی انجام نشد." }, { status: 500 });
  }
}
