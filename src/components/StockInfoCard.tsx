import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Quote, CompanyProfile } from "@/lib/finnhub";

export default function StockInfoCard({ quote, profile }: { quote: Quote | null, profile: CompanyProfile | null }) {
  if (!quote || !profile || Object.keys(profile).length === 0) {
    return (
      <div className="glass-card p-6 flex items-center justify-center">
        <span className="text-textMuted">No company information found for this ticker.</span>
      </div>
    );
  }
  
  const dp = quote.dp ?? 0;
  const isPositive = dp >= 0;
  
  return (
    <div className="glass-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div className="flex items-center gap-4">
        <div className="h-16 w-16 bg-white rounded-xl flex items-center justify-center overflow-hidden shrink-0 relative">
          {profile.logo ? (
            <Image src={profile.logo} alt="Logo" fill className="object-contain p-2" unoptimized />
          ) : (
            <span className="text-2xl font-bold text-black">{profile.ticker?.[0] || '?'}</span>
          )}
        </div>
        <div>
          <h1 className="text-2xl font-bold text-textMain tracking-tight">{profile.name || 'Unknown Company'}</h1>
          <p className="text-sm text-textMuted mt-1">
            {profile.ticker || 'N/A'} <span className="mx-1">•</span> {profile.exchange || "N/A"} <span className="mx-1">•</span> {profile.finnhubIndustry || "General"}
          </p>
        </div>
      </div>
      
      <div className="text-right">
        <div className="text-4xl font-bold text-textMain tracking-tighter">${(quote.c ?? 0).toFixed(2)}</div>
        <div className={`flex items-center justify-end gap-1 mt-2 text-sm font-medium ${isPositive ? 'text-success' : 'text-danger'}`}>
          {isPositive ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
          <span>{isPositive ? '+' : ''}{(quote.d ?? 0).toFixed(2)}</span>
          <span>({isPositive ? '+' : ''}{dp.toFixed(2)}%)</span>
        </div>
      </div>
    </div>
  );
}
