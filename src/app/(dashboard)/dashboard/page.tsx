export const dynamic = 'force-dynamic';
import { prisma } from "@/lib/prisma";
import DashboardStats from "@/components/dashboard/DashboardStats";
import DashboardCharts from "@/components/dashboard/DashboardCharts";
import UpcomingEvents from "@/components/dashboard/UpcomingEvents";

async function getData() {
  const now = new Date();
  const in30 = new Date(now.getTime() + 30*86400000);
  const in1  = new Date(now.getTime() +  1*86400000);
  const in7  = new Date(now.getTime() +  7*86400000);
  const in15 = new Date(now.getTime() + 15*86400000);

  const [totalCustomers, totalProducts, productsByType, allCustomers, r1, r7, r15] = await Promise.all([
    prisma.customer.count(),
    prisma.insuranceProduct.count(),
    prisma.insuranceProduct.groupBy({ by: ["urun_tipi"], _count: true }),
    prisma.customer.findMany({ where: { dogum_tarihi: { not: null } }, select: { id:true, ad:true, soyad:true, dogum_tarihi:true, telefon:true } }),
    prisma.insuranceProduct.findMany({ where: { bitis_tarihi: { gte:now, lte:in1  } }, include: { customer:true }, orderBy: { bitis_tarihi:"asc" } }),
    prisma.insuranceProduct.findMany({ where: { bitis_tarihi: { gt:in1,  lte:in7  } }, include: { customer:true }, orderBy: { bitis_tarihi:"asc" } }),
    prisma.insuranceProduct.findMany({ where: { bitis_tarihi: { gt:in7,  lte:in15 } }, include: { customer:true }, orderBy: { bitis_tarihi:"asc" } }),
  ]);

  const upcomingBirthdays = allCustomers.filter(c => {
    if (!c.dogum_tarihi) return false;
    const bd = new Date(c.dogum_tarihi);
    const next = new Date(now.getFullYear(), bd.getMonth(), bd.getDate());
    if (next < now) next.setFullYear(now.getFullYear()+1);
    return next <= in30;
  });

  return { totalCustomers, totalProducts, upcomingBirthdays,
    productsByType: productsByType.map(p => ({ name: p.urun_tipi, value: p._count })),
    renewals: { days1:r1, days7:r7, days15:r15 },
  };
}

export default async function DashboardPage() {
  const data = await getData();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Genel bakis ve ozet bilgiler</p>
      </div>
      <DashboardStats totalCustomers={data.totalCustomers} totalProducts={data.totalProducts} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCharts productsByType={data.productsByType} />
        <UpcomingEvents birthdays={data.upcomingBirthdays} renewals={data.renewals} />
      </div>
    </div>
  );
}
