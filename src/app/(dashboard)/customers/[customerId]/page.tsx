export const dynamic = 'force-dynamic';
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Pencil, Phone, Mail, MapPin, Baby, FileText } from "lucide-react";
import { formatDate, formatCurrency, getDaysUntil, getExpiryColor, URUN_TIPI_LABELS } from "@/lib/utils";
import DeleteCustomerButton from "@/components/customers/DeleteCustomerButton";
import AddProductModal from "@/components/customers/AddProductModal";
import DeleteProductButton from "@/components/customers/DeleteProductButton";

export default async function CustomerDetailPage({ params }: { params: { customerId:string } }) {
  const customer = await prisma.customer.findUnique({
    where: { id: params.customerId },
    include: { products: { orderBy: { bitis_tarihi:"asc" } } },
  });
  if (!customer) notFound();

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <Link href="/customers" className="p-2 hover:bg-gray-100 rounded-lg transition-colors"><ArrowLeft className="w-4 h-4"/></Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{customer.ad} {customer.soyad}</h1>
            <p className="text-gray-500 text-sm font-mono">{customer.tc_kimlik}</p>
          </div>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Link href={`/customers/${customer.id}/edit`}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Pencil className="w-4 h-4"/>Duzenle
          </Link>
          <DeleteCustomerButton id={customer.id} name={`${customer.ad} ${customer.soyad}`}/>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
            <h2 className="text-base font-semibold text-gray-900 mb-4">Kisisel Bilgiler</h2>
            <div className="space-y-3 text-sm text-gray-600">
              {customer.telefon && <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-gray-400 shrink-0"/>{customer.telefon}</div>}
              {customer.email   && <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-gray-400 shrink-0"/>{customer.email}</div>}
              {customer.sehir   && <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-gray-400 shrink-0"/>{customer.sehir}{customer.adres && ` – ${customer.adres}`}</div>}
              {customer.dogum_tarihi && <div className="flex items-center gap-2"><span className="text-gray-400">🎂</span>{formatDate(customer.dogum_tarihi)}</div>}
              {customer.cocuk_var_mi && (
                <div className="flex items-center gap-2">
                  <Baby className="w-4 h-4 text-gray-400 shrink-0"/>
                  {customer.cocuk_sayisi} cocuk{customer.cocuk_bilgileri && ` – ${customer.cocuk_bilgileri}`}
                </div>
              )}
            </div>
          </div>
          {customer.notlar && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <p className="text-xs font-semibold text-amber-700 mb-1">Notlar</p>
              <p className="text-sm text-amber-800">{customer.notlar}</p>
            </div>
          )}
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <h2 className="text-base font-semibold text-gray-900 flex items-center gap-2">
                <FileText className="w-4 h-4"/>Policeler ({customer.products.length})
              </h2>
              <AddProductModal customerId={customer.id}/>
            </div>
            {customer.products.length===0 ? (
              <div className="py-12 text-center text-gray-400 text-sm">Henuz police eklenmemis</div>
            ) : (
              <div className="divide-y divide-gray-50">
                {customer.products.map(p => {
                  const days = getDaysUntil(p.bitis_tarihi);
                  const color = getExpiryColor(p.bitis_tarihi);
                  return (
                    <div key={p.id} className="p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <span className="font-semibold text-sm text-gray-900">{URUN_TIPI_LABELS[p.urun_tipi]}</span>
                            <span className="text-xs text-gray-400">–</span>
                            <span className="text-xs text-gray-500">{p.sirket_adi}</span>
                          </div>
                          <p className="text-xs text-gray-400 font-mono">{p.police_no}</p>
                          <div className="flex gap-4 mt-1 text-xs text-gray-500 flex-wrap">
                            <span>Bas: {formatDate(p.baslangic_tarihi)}</span>
                            <span>Bit: {formatDate(p.bitis_tarihi)}</span>
                            <span>Prim: {formatCurrency(p.prim_tutari)}</span>
                            {p.toplam_teminat && <span>Tem: {formatCurrency(p.toplam_teminat)}</span>}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${color}`}>
                            {days<=0 ? "Suresi Doldu" : `${days} gun`}
                          </span>
                          <DeleteProductButton id={p.id}/>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
