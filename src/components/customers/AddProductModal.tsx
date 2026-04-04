"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, X, Loader2 } from "lucide-react";
const TYPES = ["BES","Hayat","Saglik","Trafik","Kasko"];
const empty = { urun_tipi:"BES", police_no:"", baslangic_tarihi:"", bitis_tarihi:"", prim_tutari:"", sirket_adi:"", toplam_teminat:"" };
export default function AddProductModal({ customerId }: { customerId:string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(empty);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement>) => setForm({...form, [k]:e.target.value});
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true);
    await fetch("/api/products", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({
      ...form, customerId,
      prim_tutari: parseFloat(form.prim_tutari),
      toplam_teminat: form.toplam_teminat ? parseFloat(form.toplam_teminat) : null,
      baslangic_tarihi: new Date(form.baslangic_tarihi).toISOString(),
      bitis_tarihi: new Date(form.bitis_tarihi).toISOString(),
    })});
    setLoading(false); setOpen(false); setForm(empty); router.refresh();
  };
  const inp = "w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500";
  return (
    <>
      <button onClick={()=>setOpen(true)} className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-navy-950 text-white rounded-lg hover:bg-blue-900 transition-colors">
        <Plus className="w-3.5 h-3.5"/>Police Ekle
      </button>
      {open && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-5 py-4 border-b sticky top-0 bg-white z-10">
              <h3 className="font-semibold text-gray-900">Yeni Police Ekle</h3>
              <button onClick={()=>setOpen(false)} className="p-1 hover:bg-gray-100 rounded-lg"><X className="w-4 h-4"/></button>
            </div>
            <form onSubmit={submit} className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-xs font-medium text-gray-700 mb-1">Urun Tipi *</label>
                  <select value={form.urun_tipi} onChange={set("urun_tipi")} className={inp} required>
                    {TYPES.map(t=><option key={t} value={t}>{t}</option>)}
                  </select></div>
                <div><label className="block text-xs font-medium text-gray-700 mb-1">Police No *</label>
                  <input type="text" value={form.police_no} onChange={set("police_no")} className={inp} required/></div>
                <div><label className="block text-xs font-medium text-gray-700 mb-1">Sirket *</label>
                  <input type="text" value={form.sirket_adi} onChange={set("sirket_adi")} className={inp} required/></div>
                <div><label className="block text-xs font-medium text-gray-700 mb-1">Prim (TL) *</label>
                  <input type="number" step="0.01" value={form.prim_tutari} onChange={set("prim_tutari")} className={inp} required/></div>
                <div><label className="block text-xs font-medium text-gray-700 mb-1">Baslangic *</label>
                  <input type="date" value={form.baslangic_tarihi} onChange={set("baslangic_tarihi")} className={inp} required/></div>
                <div><label className="block text-xs font-medium text-gray-700 mb-1">Bitis *</label>
                  <input type="date" value={form.bitis_tarihi} onChange={set("bitis_tarihi")} className={inp} required/></div>
              </div>
              {form.urun_tipi==="Hayat" && (
                <div><label className="block text-xs font-medium text-gray-700 mb-1">Toplam Teminat (TL)</label>
                  <input type="number" step="0.01" value={form.toplam_teminat} onChange={set("toplam_teminat")} className={inp}/></div>
              )}
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={()=>setOpen(false)} className="flex-1 py-2 text-sm font-medium border border-gray-200 rounded-lg hover:bg-gray-50">Iptal</button>
                <button type="submit" disabled={loading} className="flex-1 py-2 text-sm font-medium bg-navy-950 text-white rounded-lg hover:bg-blue-900 flex items-center justify-center gap-2 disabled:opacity-70">
                  {loading&&<Loader2 className="w-3.5 h-3.5 animate-spin"/>}Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
