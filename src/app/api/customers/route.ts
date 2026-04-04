export const dynamic = 'force-dynamic';
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { searchParams } = new URL(req.url);
  const search = searchParams.get("search") || "";
  const sehir = searchParams.get("sehir") || "";
  const urunTipi = searchParams.get("urunTipi") || "";
  const sirketAdi = searchParams.get("sirketAdi") || "";
  const cocukDurumu = searchParams.get("cocukDurumu") || "";
  const where: any = {};
  if (search) where.OR = [
    { ad: { contains: search, mode: "insensitive" } },
    { soyad: { contains: search, mode: "insensitive" } },
    { tc_kimlik: { contains: search } },
  ];
  if (sehir) where.sehir = { contains: sehir, mode: "insensitive" };
  if (cocukDurumu === "var") where.cocuk_var_mi = true;
  if (cocukDurumu === "yok") where.cocuk_var_mi = false;
  if (urunTipi || sirketAdi) {
    const pf: any = {};
    if (urunTipi) pf.urun_tipi = urunTipi;
    if (sirketAdi) pf.sirket_adi = { contains: sirketAdi, mode: "insensitive" };
    where.products = { some: pf };
  }
  const customers = await prisma.customer.findMany({
    where, include: { products: true }, orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(customers);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const customer = await prisma.customer.create({ data: body, include: { products: true } });
  return NextResponse.json(customer, { status: 201 });
}
