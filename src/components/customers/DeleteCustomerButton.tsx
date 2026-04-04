"use client";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
export default function DeleteCustomerButton({ id, name }: { id:string; name:string }) {
  const router = useRouter();
  const del = async () => {
    if (!confirm(`"${name}" adli musteriyi silmek istediginize emin misiniz? Tum policeleri de silinecektir.`)) return;
    await fetch(`/api/customers/${id}`, { method:"DELETE" });
    router.push("/customers");
  };
  return (
    <button onClick={del} className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors">
      <Trash2 className="w-4 h-4"/>Sil
    </button>
  );
}
