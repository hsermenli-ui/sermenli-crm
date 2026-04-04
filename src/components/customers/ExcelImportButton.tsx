"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, Loader2 } from "lucide-react";
export default function ExcelImportButton() {
  const ref = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const handle = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/import", { method:"POST", body:fd });
    const d = await res.json();
    alert(`Import tamam: ${d.created} yeni, ${d.updated} guncellendi.`);
    setLoading(false);
    router.refresh();
    if (ref.current) ref.current.value = "";
  };
  return (
    <>
      <input ref={ref} type="file" accept=".xlsx,.xls" className="hidden" onChange={handle}/>
      <button onClick={()=>ref.current?.click()} disabled={loading}
        className="flex items-center gap-2 px-3 py-2 text-sm font-medium border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-70">
        {loading?<Loader2 className="w-4 h-4 animate-spin"/>:<Upload className="w-4 h-4"/>}
        Excel Yukle
      </button>
    </>
  );
}
