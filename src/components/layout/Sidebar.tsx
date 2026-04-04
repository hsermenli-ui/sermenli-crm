"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { LayoutDashboard, Users, LogOut, Shield, Wifi } from "lucide-react";
import { useEffect, useState } from "react";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/customers", label: "Musteriler", icon: Users },
];

export default function Sidebar() {
  const p = usePathname();
  const [online, setOnline] = useState(true);
  useEffect(() => {
    setOnline(navigator.onLine);
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
  }, []);

  return (
    <aside className="hidden md:flex flex-col w-64 bg-navy-950 text-white shrink-0">
      <div className="flex items-center gap-3 px-6 py-5 border-b border-blue-900">
        <div className="flex items-center justify-center w-9 h-9 bg-white rounded-xl">
          <Shield className="w-5 h-5 text-navy-950" />
        </div>
        <div>
          <p className="font-bold text-sm leading-none">Sermenli Sigorta</p>
          <p className="text-blue-300 text-xs mt-0.5">CRM Sistemi</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = p === href || p.startsWith(href + "/");
          return (
            <Link key={href} href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${active ? "bg-blue-800 text-white" : "text-blue-200 hover:bg-blue-900 hover:text-white"}`}>
              <Icon className="w-4 h-4 shrink-0" />{label}
            </Link>
          );
        })}
      </nav>

      <div className="px-4 py-3 border-t border-blue-900">
        <div className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs mb-2 ${online ? "bg-green-900 text-green-300" : "bg-red-900 text-red-300"}`}>
          <Wifi className="w-3 h-3" />
          {online ? "Cevrimici" : "Cevrimdisi (Offline)"}
        </div>
        <button onClick={() => signOut({ callbackUrl: "/login" })}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-blue-200 hover:bg-blue-900 hover:text-white transition-colors w-full">
          <LogOut className="w-4 h-4" />Cikis Yap
        </button>
      </div>
    </aside>
  );
}
