export const dynamic = 'force-dynamic';
import { prisma } from "@/lib/prisma";
import CustomerList from "@/components/customers/CustomerList";
import Link from "next/link";
import { UserPlus } from "lucide-react";
import ExcelImportButton from "@/components/customers/ExcelImportButton";

export default async function CustomersPage() {
  const customers = await prisma.customer.findMany({ include:{products:true}, orderBy:{createdAt:"desc"} });
  const cities   = (await prisma.customer.findMany({ where:{sehir:{not:null}}, select:{sehir:true}, distinct:["sehir"] })).map(c=>c.sehir!).filter(Boolean);
  const companies= (await prisma.insuranceProduct.findMany({ select:{sirket_adi:true}, distinct:["sirket_adi"] })).map(c=>c.sirket_adi).filter(Boolean);
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Musteriler</h1>
          <p className="text-gray-500 text-sm mt-1">{customers.length} musteri kayitli</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <a href="/api/export" className="flex items-center gap-2 px-3 py-2 text-sm font-medium border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            Excel Indir
          </a>
          <ExcelImportButton/>
          <Link href="/customers/new" className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-navy-950 text-white rounded-lg hover:bg-blue-900 transition-colors">
            <UserPlus className="w-4 h-4"/>Yeni Musteri
          </Link>
        </div>
      </div>
      <CustomerList initialCustomers={customers as any} cities={cities} companies={companies}/>
    </div>
  );
}
