"use client";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import StockInfoCard from "@/components/StockInfoCard";
import ChartCard from "@/components/ChartCard";
import NewsList from "@/components/NewsList";
import Sidebar from "@/components/Sidebar";
import { Quote, CompanyProfile, NewsItem } from "@/lib/finnhub";

export default function Home() {
  const [ticker, setTicker] = useState("AAPL");
  const [quote, setQuote] = useState<Quote | null>(null);
  const [profile, setProfile] = useState<CompanyProfile | null>(null);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [candles, setCandles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function fetchData() {
      setLoading(true);
      try {
        const res = await fetch(`/api/stock?ticker=${ticker}`);
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        
        if (active) {
          setQuote(data.quote);
          setProfile(data.profile);
          setNews(data.news);
          setCandles(data.candles);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        if (active) setLoading(false);
      }
    }
    fetchData();
    return () => { active = false };
  }, [ticker]);

  return (
    <main className="min-h-screen pt-24 px-4 md:px-8 max-w-[1600px] mx-auto space-y-6 pb-10">
      <Navbar onSearch={(newTicker) => setTicker(newTicker.toUpperCase())} currentTicker={ticker} />
      
      {loading ? (
        <div className="flex items-center justify-center h-64 text-textMuted animate-pulse">Loading market data for {ticker}...</div>
      ) : (
        <div className="flex flex-col xl:flex-row gap-6 items-start">
          <Sidebar quote={quote} ticker={ticker} />
          
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start w-full">
            <div className="lg:col-span-2 space-y-6">
              <StockInfoCard quote={quote} profile={profile} />
              <ChartCard data={candles} ticker={ticker} />
            </div>
            <div className="lg:col-span-1 h-full max-h-[90vh]">
              <NewsList news={news} />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
