export const dynamic = 'force-dynamic';
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import CustomerForm from "@/components/customers/CustomerForm";
export default function NewCustomerPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center gap-3">
        <Link href="/customers" className="p-2 hover:bg-gray-100 rounded-lg transition-colors"><ArrowLeft className="w-4 h-4"/></Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Yeni Musteri</h1>
          <p className="text-gray-500 text-sm">Musteri bilgilerini doldurun</p>
        </div>
      </div>
      <CustomerForm mode="create"/>
    </div>
  );
}
