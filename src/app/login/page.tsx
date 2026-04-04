export const dynamic = 'force-dynamic';  
"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Shield, Eye, EyeOff, Loader2, WifiOff } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("admin@sermenli.com");
  const [password, setPassword] = useState("admin123");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const result = await signIn("credentials", { email, password, redirect: false });
    if (result?.error) { setError("E-posta veya sifre hatali."); setLoading(false); }
    else router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-lg mb-4">
            <Shield className="w-9 h-9 text-navy-950" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Sermenli Sigorta</h1>
          <p className="text-blue-300 mt-1 text-sm">Musteri ve Police Yonetim Sistemi</p>
        </div>
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Giris Yap</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">E-posta</label>
              <input type="email" value={email} onChange={e=>setEmail(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sifre</label>
              <div className="relative">
                <input type={showPwd?"text":"password"} value={password} onChange={e=>setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" required />
                <button type="button" onClick={()=>setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {showPwd ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}
                </button>
              </div>
            </div>
            {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2.5 rounded-lg text-sm">{error}</div>}
            <button type="submit" disabled={loading}
              className="w-full bg-navy-950 hover:bg-navy-800 text-white font-medium py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-70 mt-2">
              {loading && <Loader2 className="w-4 h-4 animate-spin"/>}
              {loading ? "Giris yapiliyor..." : "Giris Yap"}
            </button>
          </form>
          <p className="text-center text-xs text-gray-400 mt-6">Demo: admin@sermenli.com / admin123</p>
        </div>
        <div className="flex items-center justify-center gap-2 mt-4 text-blue-300 text-xs">
          <WifiOff className="w-3 h-3"/> Offline kullanim desteklenir (PWA)
        </div>
      </div>
    </div>
  );
}
