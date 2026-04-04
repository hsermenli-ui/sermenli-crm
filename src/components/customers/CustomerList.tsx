"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Filter, Eye, Pencil, Trash2, ChevronRight } from "lucide-react";
import { URUN_TIPI_LABELS } from "@/lib/utils";
import { useRouter } from "next/navigation";

interface Product { id:string; urun_tipi:string; sirket_adi:string; bitis_tarihi:string|Date; }
interface Customer { id:string; ad:string; soyad:string; tc_kimlik:string; telefon:string; email:string|null; sehir:string|null; cocuk_var_mi:boolean; products:Product[]; }
interface Props { initialCustomers:Customer[]; cities:string[]; companies:string[]; }

export default function CustomerList({ initialCustomers, cities, companies }: Props) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [fc, setFc] = useState(""); const [ft, setFt] = useState(""); const [fs, setFs] = useState(""); const [fch, setFch] = useState("");
  const [showF, setShowF] = useState(false);

  const filtered = useMemo(() => initialCustomers.filter(c => {
    const s = search.toLowerCase();
    if (search && !`${c.ad} ${c.soyad} ${c.tc_kimlik}`.toLowerCase().includes(s)) return false;
    if (fc && c.sehir !== fc) return false;
    if (ft && !c.products.some(p=>p.urun_tipi===ft)) return false;
    if (fs && !c.products.some(p=>p.sirket_adi===fs)) return false;
    if (fch==="var" && !c.cocuk_var_mi) return false;
    if (fch==="yok" && c.cocuk_var_mi) return false;
    return true;
  }), [initialCustomers, search, fc, ft, fs, fch]);

  const del = async (id:string, name:string) => {
    if (!confirm(`"${name}" adli musteriyi silmek istediginize emin misiniz?`)) return;
    await fetch(`/api/customers/${id}`, { method:"DELETE" });
    router.refresh();
  };

  const sel = "text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white";

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"/>
            <input type="text" placeholder="Ad, soyad veya TC kimlik ara..." value={search} onChange={e=>setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
          </div>
          <button onClick={()=>setShowF(!showF)}
            className={`flex items-center gap-2 px-3 py-2 text-sm font-medium border rounded-lg transition-colors ${showF?"bg-navy-950 text-white border-navy-950":"border-gray-200 hover:bg-gray-50"}`}>
            <Filter className="w-4 h-4"/>Filtrele
          </button>
        </div>
        {showF && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3 pt-3 border-t border-gray-100">
            <select value={fc} onChange={e=>setFc(e.target.value)} className={sel}>
              <option value="">Tum Sehirler</option>
              {cities.map(c=><option key={c} value={c}>{c}</option>)}
            </select>
            <select value={ft} onChange={e=>setFt(e.target.value)} className={sel}>
              <option value="">Tum Urunler</option>
              {Object.entries(URUN_TIPI_LABELS).map(([k,v])=><option key={k} value={k}>{v}</option>)}
            </select>
            <select value={fs} onChange={e=>setFs(e.target.value)} className={sel}>
              <option value="">Tum Sirketler</option>
              {companies.map(c=><option key={c} value={c}>{c}</option>)}
            </select>
            <select value={fch} onChange={e=>setFch(e.target.value)} className={sel}>
              <option value="">Cocuk Durumu</option>
              <option value="var">Cocuklu</option>
              <option value="yok">Cocuksuz</option>
            </select>
          </div>
        )}
      </div>

      <p className="text-sm text-gray-500">{filtered.length} sonuc</p>

      {/* Mobile */}
      <div className="md:hidden space-y-3">
        {filtered.map(c => (
          <Link key={c.id} href={`/customers/${c.id}`}
            className="block bg-white rounded-xl border border-gray-200 p-4 shadow-sm hover:border-blue-300 transition-colors">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-semibold text-gray-900">{c.ad} {c.soyad}</p>
                <p className="text-xs text-gray-500 mt-0.5">{c.tc_kimlik} · {c.telefon}</p>
                {c.sehir && <p className="text-xs text-gray-400">{c.sehir}</p>}
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400 mt-1 shrink-0"/>
            </div>
            <div className="flex gap-1 mt-2 flex-wrap">
              {c.products.map(p=><span key={p.id} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">{p.urun_tipi}</span>)}
            </div>
          </Link>
        ))}
      </div>

      {/* Desktop */}
      <div className="hidden md:block bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              {["Musteri","TC Kimlik","Telefon","Sehir","Urunler","Islemler"].map(h=>(
                <th key={h} className={`px-4 py-3 font-semibold text-gray-600 ${h==="Islemler"?"text-right":"text-left"}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length===0 && <tr><td colSpan={6} className="text-center py-12 text-gray-400">Musteri bulunamadi</td></tr>}
            {filtered.map(c=>(
              <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <p className="font-medium text-gray-900">{c.ad} {c.soyad}</p>
                  <p className="text-xs text-gray-400">{c.email||"-"}</p>
                </td>
                <td className="px-4 py-3 text-gray-600 font-mono text-xs">{c.tc_kimlik}</td>
                <td className="px-4 py-3 text-gray-600">{c.telefon}</td>
                <td className="px-4 py-3 text-gray-500">{c.sehir||"-"}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-1 flex-wrap">
                    {c.products.map(p=><span key={p.id} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-100">{p.urun_tipi}</span>)}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <Link href={`/customers/${c.id}`} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-blue-600"><Eye className="w-4 h-4"/></Link>
                    <Link href={`/customers/${c.id}/edit`} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-green-600"><Pencil className="w-4 h-4"/></Link>
                    <button onClick={()=>del(c.id,`${c.ad} ${c.soyad}`)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-red-600"><Trash2 className="w-4 h-4"/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
