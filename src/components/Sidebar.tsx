import { TrendingDown, TrendingUp, AlertTriangle, CheckCircle, BarChart2 } from "lucide-react";
import { Quote } from "@/lib/finnhub";

export default function Sidebar({ quote, ticker }: { quote: Quote | null, ticker: string }) {
  if (!quote) return null;
  
  const dp = quote.dp ?? 0;
  const isBullish = dp >= 0;
  const recommendation = isBullish && dp > 1 ? "BUY" : (dp < -1 ? "SELL" : "HOLD");
  
  return (
    <aside className="w-full xl:w-72 shrink-0 space-y-6">
      <div className="glass-card p-6">
        <h3 className="text-sm font-semibold text-textMuted uppercase tracking-wider mb-4">Market Sentiment</h3>
        <div className="flex items-center gap-3 mb-2">
          {isBullish ? (
            <div className="p-3 bg-success/20 rounded-xl text-success"><TrendingUp className="h-6 w-6" /></div>
          ) : (
            <div className="p-3 bg-danger/20 rounded-xl text-danger"><TrendingDown className="h-6 w-6" /></div>
          )}
          <div>
            <div className={`text-xl font-bold ${isBullish ? 'text-success' : 'text-danger'}`}>
              {isBullish ? 'Bullish' : 'Bearish'}
            </div>
            <div className="text-xs text-textMuted">Short-term Outlook</div>
          </div>
        </div>
      </div>
      
      <div className="glass-card p-6">
        <h3 className="text-sm font-semibold text-textMuted uppercase tracking-wider mb-4">Recommendation</h3>
        <div className="flex items-center gap-3">
          {recommendation === "BUY" && <div className="p-3 bg-primary/20 rounded-xl text-primary"><CheckCircle className="h-6 w-6" /></div>}
          {recommendation === "SELL" && <div className="p-3 bg-danger/20 rounded-xl text-danger"><AlertTriangle className="h-6 w-6" /></div>}
          {recommendation === "HOLD" && <div className="p-3 bg-yellow-500/20 rounded-xl text-yellow-500"><BarChart2 className="h-6 w-6" /></div>}
          
          <div>
            <div className={`text-xl font-bold ${
              recommendation === "BUY" ? 'text-primary' : (recommendation === "SELL" ? 'text-danger' : 'text-yellow-500')
            }`}>
              {recommendation}
            </div>
            <div className="text-xs text-textMuted">Analyst Consensus</div>
          </div>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-sm font-semibold text-textMuted uppercase tracking-wider mb-4">Quick Stats</h3>
        <div className="space-y-4">
          <div className="flex justify-between border-b border-cardBorder pb-2">
            <span className="text-textMuted text-sm">Prev Close</span>
            <span className="text-textMain font-medium">${(quote.pc ?? 0).toFixed(2)}</span>
          </div>
          <div className="flex justify-between border-b border-cardBorder pb-2">
            <span className="text-textMuted text-sm">Open</span>
            <span className="text-textMain font-medium">${(quote.o ?? 0).toFixed(2)}</span>
          </div>
          <div className="flex justify-between border-b border-cardBorder pb-2">
            <span className="text-textMuted text-sm">Day's Range</span>
            <span className="text-textMain font-medium">${(quote.l ?? 0).toFixed(2)} - ${(quote.h ?? 0).toFixed(2)}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
