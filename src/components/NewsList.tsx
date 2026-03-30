import { ExternalLink } from "lucide-react";
import { NewsItem } from "@/lib/finnhub";

export default function NewsList({ news }: { news: NewsItem[] }) {
  return (
    <div className="glass-card p-6 h-full flex flex-col max-h-[800px]">
      <h2 className="text-xl font-bold text-textMain tracking-tight mb-6 hidden lg:block">Latest News</h2>
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
        {news.length === 0 ? (
          <p className="text-textMuted text-sm">No recent news found.</p>
        ) : news.map((item) => (
          <a key={item.id} href={item.url} target="_blank" rel="noopener noreferrer" className="block p-4 rounded-xl border border-transparent hover:border-cardBorder hover:bg-background transition-all group">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-textMain group-hover:text-primary transition-colors line-clamp-2">
                  {item.headline}
                </p>
                <div className="flex items-center gap-2 mt-2 text-xs text-textMuted">
                  <span className="font-semibold">{item.source}</span>
                  <span>•</span>
                  <span>{new Date(item.datetime * 1000).toLocaleDateString()}</span>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-textMuted opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-1" />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
