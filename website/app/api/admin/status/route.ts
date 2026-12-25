import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  id: z.string().min(1),
  status: z.enum(["NEW", "REVIEWING", "CONTACTED", "ENROLLED", "COMPLETED", "CANCELLED"])
});

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: "درخواست نامعتبر است." }, { status: 403 });
  }
  const form = await request.formData();
  const parsed = schema.safeParse({ id: form.get("id"), status: form.get("status") });
  if (!parsed.success) return NextResponse.redirect(new URL("/admin?error=invalid", request.url));
  try {
    await prisma.inquiry.update({ where: { id: parsed.data.id }, data: { status: parsed.data.status } });
    return NextResponse.redirect(new URL("/admin?updated=1", request.url));
  } catch {
    return NextResponse.redirect(new URL("/admin?error=update", request.url));
  }
}
