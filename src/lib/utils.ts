import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }

export function formatDate(date: Date | string | null | undefined): string {
  if (!date) return "-";
  return new Date(date).toLocaleDateString("tr-TR", { day:"2-digit", month:"2-digit", year:"numeric" });
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("tr-TR", { style:"currency", currency:"TRY" }).format(amount);
}

export function getDaysUntil(date: Date | string): number {
  return Math.ceil((new Date(date).getTime() - Date.now()) / 86400000);
}

export function getExpiryColor(date: Date | string): string {
  const d = getDaysUntil(date);
  if (d <= 7)  return "text-red-700 bg-red-50 border-red-300";
  if (d <= 15) return "text-orange-700 bg-orange-50 border-orange-300";
  return "text-green-700 bg-green-50 border-green-300";
}

export const URUN_TIPI_LABELS: Record<string,string> = {
  BES:"BES", Hayat:"Hayat Sig.", Saglik:"Saglik Sig.", Trafik:"Trafik Sig.", Kasko:"Kasko"
};

export const URUN_TIPI_COLORS: Record<string,string> = {
  BES:"#1e3a8a", Hayat:"#1d4ed8", Saglik:"#0891b2", Trafik:"#0d9488", Kasko:"#7c3aed"
};
