"use client";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
export default function DeleteProductButton({ id }: { id:string }) {
  const router = useRouter();
  const del = async () => {
    if (!confirm("Bu policeyi silmek istediginize emin misiniz?")) return;
    await fetch(`/api/products/${id}`, { method:"DELETE" });
    router.refresh();
  };
  return (
    <button onClick={del} className="p-1.5 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-600 transition-colors">
      <Trash2 className="w-4 h-4"/>
    </button>
  );
}
