"use client";
import { Search, TrendingUp } from "lucide-react";
import { useState } from "react";

export default function Navbar({ onSearch, currentTicker }: { onSearch: (t: string) => void, currentTicker: string }) {
  const [input, setInput] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
      setInput("");
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-background/80 backdrop-blur-md border-b border-cardBorder z-50 px-4 md:px-8 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <TrendingUp className="text-primary h-6 w-6" />
        <span className="text-xl font-bold text-textMain tracking-tight">StockPulse</span>
      </div>
      <form onSubmit={handleSearch} className="flex items-center">
        <div className="relative w-full max-w-md hidden sm:block">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Search ticker (e.g., ${currentTicker})`}
            className="w-full bg-card border border-cardBorder rounded-lg py-2 pl-10 pr-4 text-sm text-textMain placeholder-textMuted focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
            suppressHydrationWarning
          />
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-textMuted" />
        </div>
        <button type="submit" className="ml-4 bg-cardHover border border-cardBorder hover:bg-cardBorder text-textMain px-4 py-2 rounded-lg text-sm font-medium transition-colors hidden sm:block" suppressHydrationWarning>
          Search
        </button>
      </form>
    </nav>
  );
}
