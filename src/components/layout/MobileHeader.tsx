"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { Menu, X, Shield, LayoutDashboard, Users, LogOut, Wifi, WifiOff } from "lucide-react";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/customers", label: "Musteriler", icon: Users },
];

export default function MobileHeader() {
  const [open, setOpen] = useState(false);
  const [online, setOnline] = useState(true);
  const p = usePathname();

  useEffect(() => {
    setOnline(navigator.onLine);
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
  }, []);

  return (
    <>
      <header className="md:hidden flex items-center justify-between px-4 py-3 bg-navy-950 text-white">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5" />
          <span className="font-bold text-sm">Sermenli Sigorta</span>
        </div>
        <div className="flex items-center gap-3">
          {online ? <Wifi className="w-4 h-4 text-green-400"/> : <WifiOff className="w-4 h-4 text-red-400"/>}
          <button onClick={() => setOpen(!open)}>{open ? <X className="w-5 h-5"/> : <Menu className="w-5 h-5"/>}</button>
        </div>
      </header>
      {open && (
        <div className="md:hidden bg-navy-950 text-white px-3 py-2 space-y-1 border-t border-blue-900">
          {nav.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${p===href?"bg-blue-800 text-white":"text-blue-200"}`}>
              <Icon className="w-4 h-4"/>{label}
            </Link>
          ))}
          <button onClick={() => signOut({ callbackUrl: "/login" })}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-blue-200 w-full">
            <LogOut className="w-4 h-4"/>Cikis Yap
          </button>
        </div>
      )}
    </>
  );
}
