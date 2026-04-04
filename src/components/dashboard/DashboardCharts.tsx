"use client";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { URUN_TIPI_COLORS, URUN_TIPI_LABELS } from "@/lib/utils";
export default function DashboardCharts({ productsByType }: { productsByType: { name:string; value:number }[] }) {
  const data = productsByType.map(p => ({ name: URUN_TIPI_LABELS[p.name]||p.name, value:p.value, color: URUN_TIPI_COLORS[p.name]||"#94a3b8" }));
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
      <h2 className="text-base font-semibold text-gray-900 mb-4">Urun Dagilimi</h2>
      {data.length===0 ? (
        <div className="flex items-center justify-center h-48 text-gray-400 text-sm">Henuz urun yok</div>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={3} dataKey="value">
              {data.map((e,i) => <Cell key={i} fill={e.color}/>)}
            </Pie>
            <Tooltip formatter={(v:number,n:string)=>[v+" police",n]}/>
            <Legend/>
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
