import Link from "next/link";
import { formatDate, getDaysUntil } from "@/lib/utils";
interface Props {
  birthdays: { id:string; ad:string; soyad:string; dogum_tarihi:Date|null; telefon:string }[];
  renewals: { days1:any[]; days7:any[]; days15:any[] };
}
export default function UpcomingEvents({ birthdays, renewals }: Props) {
  const all = [...renewals.days1, ...renewals.days7, ...renewals.days15];
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <h2 className="text-base font-semibold text-gray-900 mb-3">Yaklasan Dogum Gunleri <span className="text-xs text-gray-400 font-normal">(30 gun)</span></h2>
        {birthdays.length===0 ? <p className="text-gray-400 text-sm">Yaklasan dogum gunu yok</p> : (
          <div className="space-y-1">
            {birthdays.slice(0,5).map(c => (
              <Link key={c.id} href={`/customers/${c.id}`} className="flex items-center justify-between py-1.5 hover:bg-gray-50 rounded px-1">
                <span className="text-sm font-medium">{c.ad} {c.soyad}</span>
                <span className="text-xs text-gray-500">{formatDate(c.dogum_tarihi)}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <h2 className="text-base font-semibold text-gray-900 mb-3">Yaklasan Yenilemeler</h2>
        {all.length===0 ? <p className="text-gray-400 text-sm">Yaklasan yenileme yok</p> : (
          <div className="space-y-1">
            {all.slice(0,6).map(p => {
              const days = getDaysUntil(p.bitis_tarihi);
              return (
                <Link key={p.id} href={`/customers/${p.customerId}`} className="flex items-center justify-between py-1.5 hover:bg-gray-50 rounded px-1">
                  <div>
                    <p className="text-sm font-medium">{p.customer.ad} {p.customer.soyad}</p>
                    <p className="text-xs text-gray-400">{p.urun_tipi} – {p.sirket_adi}</p>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${days<=1?"bg-red-100 text-red-700":days<=7?"bg-orange-100 text-orange-700":"bg-yellow-100 text-yellow-700"}`}>
                    {days} gun
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
