"use client";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useState } from "react";

const timeframes = ["1D", "1W", "1M", "3M", "1Y", "ALL"];

export default function ChartCard({ data, ticker }: { data: any[], ticker: string }) {
  const [activeRange, setActiveRange] = useState("1M");

  if (!data || data.length === 0) {
    return (
      <div className="glass-card p-6 h-[400px] flex items-center justify-center">
        <span className="text-textMuted text-sm">No chart data available for {ticker}</span>
      </div>
    );
  }
  
  return (
    <div className="glass-card p-6 h-[400px] flex flex-col">
      <div className="flex items-center gap-2 mb-6 bg-background rounded-lg p-1 w-fit border border-cardBorder">
        {timeframes.map((tf) => (
          <button
            key={tf}
            onClick={() => setActiveRange(tf)}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
              activeRange === tf ? "bg-cardHover text-primary shadow-sm" : "text-textMuted hover:text-textMain"
            }`}
          >
            {tf}
          </button>
        ))}
      </div>
      
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
          <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} dy={10} minTickGap={30} />
            <YAxis domain={['auto', 'auto']} axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#122c12', borderColor: '#1e401e', borderRadius: '8px' }}
              itemStyle={{ color: '#f9fafb' }}
              labelStyle={{ color: '#9ca3af', marginBottom: '4px' }}
            />
            <Area type="monotone" dataKey="price" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorPrice)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
