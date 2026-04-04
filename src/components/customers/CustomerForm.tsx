"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

interface F {
  ad:string; soyad:string; tc_kimlik:string; telefon:string; email:string;
  dogum_tarihi:string; sehir:string; adres:string;
  cocuk_var_mi:boolean; cocuk_sayisi:string; cocuk_bilgileri:string; notlar:string;
}

export default function CustomerForm({ initialData, mode }: { initialData?: Partial<F>&{id?:string}; mode:"create"|"edit" }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<F>({
    ad: initialData?.ad||"", soyad: initialData?.soyad||"",
    tc_kimlik: initialData?.tc_kimlik||"", telefon: initialData?.telefon||"",
    email: initialData?.email||"",
    dogum_tarihi: initialData?.dogum_tarihi ? new Date(initialData.dogum_tarihi as any).toISOString().split("T")[0] : "",
    sehir: initialData?.sehir||"", adres: initialData?.adres||"",
    cocuk_var_mi: initialData?.cocuk_var_mi||false,
    cocuk_sayisi: initialData?.cocuk_sayisi?.toString()||"",
    cocuk_bilgileri: initialData?.cocuk_bilgileri||"", notlar: initialData?.notlar||"",
  });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true);
    const payload = { ...form,
      cocuk_sayisi: form.cocuk_sayisi ? parseInt(form.cocuk_sayisi) : null,
      dogum_tarihi: form.dogum_tarihi ? new Date(form.dogum_tarihi).toISOString() : null,
      email: form.email || null,
    };
    if (mode==="create") {
      const res = await fetch("/api/customers", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(payload) });
      const d = await res.json();
      router.push(`/customers/${d.id}`);
    } else {
      await fetch(`/api/customers/${initialData?.id}`, { method:"PUT", headers:{"Content-Type":"application/json"}, body:JSON.stringify(payload) });
      router.push(`/customers/${initialData?.id}`); router.refresh();
    }
  };

  const inp = "w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500";
  const set = (k: keyof F) => (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>) => setForm({...form, [k]:e.target.value});

  const fields: [string, keyof F, string, boolean][] = [
    ["Ad","ad","text",true],["Soyad","soyad","text",true],
    ["TC Kimlik No","tc_kimlik","text",true],["Telefon","telefon","tel",true],
    ["E-posta","email","email",false],["Dogum Tarihi","dogum_tarihi","date",false],
    ["Sehir","sehir","text",false],["Adres","adres","text",false],
  ];

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <h2 className="text-xs font-semibold text-gray-400 mb-4 uppercase tracking-widest">Kisisel Bilgiler</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fields.map(([label, key, type, required]) => (
            <div key={key}>
              <label className="block text-xs font-medium text-gray-700 mb-1">{label}{required?" *":""}</label>
              <input type={type} value={form[key] as string} onChange={set(key)} className={inp} required={required}/>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <h2 className="text-xs font-semibold text-gray-400 mb-4 uppercase tracking-widest">Cocuk Bilgileri</h2>
        <label className="flex items-center gap-2 cursor-pointer mb-3">
          <input type="checkbox" checked={form.cocuk_var_mi} onChange={e=>setForm({...form,cocuk_var_mi:e.target.checked})} className="w-4 h-4 accent-blue-700"/>
          <span className="text-sm text-gray-700">Cocugu var</span>
        </label>
        {form.cocuk_var_mi && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-6">
            <div><label className="block text-xs font-medium text-gray-700 mb-1">Cocuk Sayisi</label>
              <input type="number" value={form.cocuk_sayisi} onChange={set("cocuk_sayisi")} className={inp}/></div>
            <div><label className="block text-xs font-medium text-gray-700 mb-1">Cocuk Bilgileri</label>
              <input type="text" value={form.cocuk_bilgileri} onChange={set("cocuk_bilgileri")} className={inp}/></div>
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <h2 className="text-xs font-semibold text-gray-400 mb-4 uppercase tracking-widest">Notlar</h2>
        <textarea value={form.notlar} onChange={set("notlar")} rows={3} className={`${inp} resize-none`} placeholder="Musteri hakkinda notlar..."/>
      </div>

      <div className="flex gap-3">
        <button type="button" onClick={()=>router.back()} className="px-6 py-2.5 text-sm font-medium border border-gray-200 rounded-lg hover:bg-gray-50">Iptal</button>
        <button type="submit" disabled={loading} className="px-8 py-2.5 text-sm font-medium bg-navy-950 text-white rounded-lg hover:bg-blue-900 flex items-center gap-2 disabled:opacity-70">
          {loading&&<Loader2 className="w-4 h-4 animate-spin"/>}
          {mode==="create" ? "Musteri Ekle" : "Kaydet"}
        </button>
      </div>
    </form>
  );
}
