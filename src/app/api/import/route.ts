export const dynamic = 'force-dynamic';
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import * as XLSX from "xlsx";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const fd = await req.formData();
  const file = fd.get("file") as File;
  if (!file) return NextResponse.json({ error: "Dosya bulunamadi" }, { status: 400 });
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, { type: "buffer" });
  const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]) as any[];
  let created = 0, updated = 0;
  for (const row of rows) {
    const tc = String(row["TC Kimlik"]||"").trim();
    const email = String(row["Email"]||"").trim()||null;
    if (!tc) continue;
    const data: any = {
      ad: row["Ad"]||"", soyad: row["Soyad"]||"", tc_kimlik: tc,
      telefon: String(row["Telefon"]||""), email, sehir: row["Sehir"]||null,
      adres: row["Adres"]||null, cocuk_var_mi: row["Cocuk Var Mi"]==="Evet",
      notlar: row["Notlar"]||null,
    };
    const existing = await prisma.customer.findFirst({ where: { OR: [{ tc_kimlik: tc }, ...(email?[{email}]:[]) ] } });
    if (existing) { await prisma.customer.update({ where: { id: existing.id }, data }); updated++; }
    else { await prisma.customer.create({ data }); created++; }
  }
  return NextResponse.json({ created, updated, total: rows.length });
}
