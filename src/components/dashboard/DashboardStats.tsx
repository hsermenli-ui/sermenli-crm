import { Users, FileText } from "lucide-react";
export default function DashboardStats({ totalCustomers, totalProducts }: { totalCustomers:number; totalProducts:number }) {
  const stats = [
    { label:"Toplam Musteri", value:totalCustomers, icon:Users,     iconBg:"bg-blue-100",   iconColor:"text-blue-600"   },
    { label:"Toplam Police",  value:totalProducts,  icon:FileText,  iconBg:"bg-indigo-100", iconColor:"text-indigo-600" },
  ];
  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map(s => (
        <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-medium text-gray-600">{s.label}</p>
            <div className={`p-2 rounded-lg ${s.iconBg}`}><s.icon className={`w-4 h-4 ${s.iconColor}`}/></div>
          </div>
          <p className="text-3xl font-bold text-gray-900">{s.value}</p>
        </div>
      ))}
    </div>
  );
}
