import axios from 'axios';

const FINNHUB_API_KEY = process.env.FINNHUB_API_KEY;
const BASE_URL = 'https://finnhub.io/api/v1';

// Types
export interface Quote { c: number; d: number; dp: number; h: number; l: number; o: number; pc: number; }
export interface CompanyProfile { country: string; currency: string; exchange: string; name: string; ticker: string; ipo: string; marketCapitalization: number; shareOutstanding: number; logo: string; phone: string; weburl: string; finnhubIndustry: string; }
export interface NewsItem { id: number; category: string; datetime: number; headline: string; image: string; related: string; source: string; summary: string; url: string; }

// Generate mock candles
function generateMockCandles(points: number, startPrice: number) {
  const data = [];
  let currentPrice = startPrice;
  const now = Math.floor(Date.now() / 1000);
  for (let i = 0; i < points; i++) {
    currentPrice += (Math.random() - 0.48) * 2; // slightly bullish
    data.push({
      time: new Date((now - (points - i) * 3600) * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      price: Number(currentPrice.toFixed(2)),
    });
  }
  return data;
}

// API methods with graceful mock fallbacks
export async function getQuote(symbol: string): Promise<Quote> {
  try {
    if (!FINNHUB_API_KEY) throw new Error("No API Key");
    const { data } = await axios.get(`${BASE_URL}/quote?symbol=${symbol}&token=${FINNHUB_API_KEY}`);
    if (data && data.c !== undefined) return data;
    throw new Error("Invalid quote data");
  } catch (error: any) {
    console.warn(`[Mock Fallback] Finnhub getQuote failed for ${symbol}`);
    return { c: 150.25, d: 2.5, dp: 1.69, h: 151.0, l: 148.5, o: 149.0, pc: 147.75 };
  }
}

export async function getCompanyProfile(symbol: string): Promise<CompanyProfile> {
  try {
    if (!FINNHUB_API_KEY) throw new Error("No API Key");
    const { data } = await axios.get(`${BASE_URL}/stock/profile2?symbol=${symbol}&token=${FINNHUB_API_KEY}`);
    if (data && Object.keys(data).length > 0) return data;
    throw new Error("Invalid profile data");
  } catch (error: any) {
    console.warn(`[Mock Fallback] Finnhub getCompanyProfile failed for ${symbol}`);
    return {
      country: "US", currency: "USD", exchange: "NASDAQ", name: symbol === 'AAPL' ? "Apple Inc" : `${symbol} Corp`,
      ticker: symbol, ipo: "1980-12-12", marketCapitalization: 2000000, shareOutstanding: 16000,
      logo: "https://finnhub.io/api/logo?symbol=AAPL", phone: "", weburl: "", finnhubIndustry: "Technology"
    };
  }
}

export async function getCompanyNews(symbol: string): Promise<NewsItem[]> {
  try {
    if (!FINNHUB_API_KEY) throw new Error("No API Key");
    const to = new Date().toISOString().split('T')[0];
    const from = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]; // last 7 days
    const { data } = await axios.get(`${BASE_URL}/company-news?symbol=${symbol}&from=${from}&to=${to}&token=${FINNHUB_API_KEY}`);
    if (Array.isArray(data)) return data.slice(0, 10);
    throw new Error("Invalid news data");
  } catch (error: any) {
    console.warn(`[Mock Fallback] Finnhub getCompanyNews failed for ${symbol}`);
    return [
      { id: 1, category: "technology", datetime: Math.floor(Date.now() / 1000) - 3600, headline: `${symbol} announces new product breakthrough`, image: "", related: symbol, source: "Tech News", summary: "A major update today...", url: "#" },
      { id: 2, category: "business", datetime: Math.floor(Date.now() / 1000) - 7200, headline: `${symbol} quarterly earnings exceed expectations`, image: "", related: symbol, source: "Financial Times", summary: "Earnings beat estimates...", url: "#" },
    ];
  }
}

export async function getCandles(symbol: string, resolution: string = 'D') {
  try {
    if (!FINNHUB_API_KEY) throw new Error("No API Key");
    const to = Math.floor(Date.now() / 1000);
    const from = to - (30 * 24 * 60 * 60); // 30 days
    const { data } = await axios.get(`${BASE_URL}/stock/candle?symbol=${symbol}&resolution=${resolution}&from=${from}&to=${to}&token=${FINNHUB_API_KEY}`);
    
    if (data && data.s === "ok") {
      return data.t.map((timestamp: number, index: number) => ({
        time: new Date(timestamp * 1000).toLocaleDateString(),
        price: data.c[index]
      }));
    }
    throw new Error(data?.s || "Failed to fetch candles");
  } catch (error: any) {
    console.warn(`[Mock Fallback] Finnhub getCandles failed for ${symbol}:`, error?.response?.data?.error || error.message);
    return generateMockCandles(20, 150);
  }
}
