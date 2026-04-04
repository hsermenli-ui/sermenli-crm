export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import * as XLSX from "xlsx";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const customers = await prisma.customer.findMany({ include: { products: true }, orderBy: { createdAt: "desc" } });
  const rows = customers.map((c) => {
    const row: any = {
      "Ad": c.ad, "Soyad": c.soyad, "TC Kimlik": c.tc_kimlik, "Telefon": c.telefon,
      "Email": c.email||"", "Dogum Tarihi": c.dogum_tarihi ? new Date(c.dogum_tarihi).toLocaleDateString("tr-TR") : "",
      "Sehir": c.sehir||"", "Adres": c.adres||"",
      "Cocuk Var Mi": c.cocuk_var_mi?"Evet":"Hayir", "Cocuk Sayisi": c.cocuk_sayisi||"", "Notlar": c.notlar||"",
    };
    const byType: Record<string, any[]> = {};
    c.products.forEach(p => { if (!byType[p.urun_tipi]) byType[p.urun_tipi]=[]; byType[p.urun_tipi].push(p); });
    Object.entries(byType).forEach(([type, prods]) => {
      prods.forEach((p, i) => {
        const px = `${type}${i+1}_`;
        row[px+"Police No"] = p.police_no;
        row[px+"Sirket"] = p.sirket_adi;
        row[px+"Prim"] = p.prim_tutari;
        row[px+"Baslangic"] = new Date(p.baslangic_tarihi).toLocaleDateString("tr-TR");
        row[px+"Bitis"] = new Date(p.bitis_tarihi).toLocaleDateString("tr-TR");
        if (p.toplam_teminat) row[px+"Teminat"] = p.toplam_teminat;
      });
    });
    return row;
  });
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Musteriler");
  const buffer = XLSX.write(wb, { type: "buffer", bookType: "xlsx" });
  return new NextResponse(buffer, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="sermenli-${new Date().toISOString().split("T")[0]}.xlsx"`,
    },
  });
}
