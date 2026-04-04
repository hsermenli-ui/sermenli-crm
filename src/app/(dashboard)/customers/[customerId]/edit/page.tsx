export const dynamic = 'force-dynamic';  
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import CustomerForm from "@/components/customers/CustomerForm";
export default async function EditCustomerPage({ params }: { params: { customerId:string } }) {
  const c = await prisma.customer.findUnique({ where: { id: params.customerId } });
  if (!c) notFound();
  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center gap-3">
        <Link href={`/customers/${c.id}`} className="p-2 hover:bg-gray-100 rounded-lg transition-colors"><ArrowLeft className="w-4 h-4"/></Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Musteri Duzenle</h1>
          <p className="text-gray-500 text-sm">{c.ad} {c.soyad}</p>
        </div>
      </div>
      <CustomerForm mode="edit" initialData={{
        id:c.id, ad:c.ad, soyad:c.soyad, tc_kimlik:c.tc_kimlik, telefon:c.telefon,
        email:c.email||"", dogum_tarihi:c.dogum_tarihi?.toISOString()||"",
        sehir:c.sehir||"", adres:c.adres||"",
        cocuk_var_mi:c.cocuk_var_mi, cocuk_sayisi:c.cocuk_sayisi?.toString()||"",
        cocuk_bilgileri:c.cocuk_bilgileri||"", notlar:c.notlar||"",
      }}/>
    </div>
  );
}
