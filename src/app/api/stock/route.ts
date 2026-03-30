import { NextRequest, NextResponse } from "next/server";
import { getQuote, getCompanyProfile, getCompanyNews, getCandles } from "@/lib/finnhub";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const ticker = searchParams.get("ticker");

  if (!ticker) {
    return NextResponse.json({ error: "Ticker is strictly required." }, { status: 400 });
  }

  try {
    const [quote, profile, news, candles] = await Promise.all([
      getQuote(ticker),
      getCompanyProfile(ticker),
      getCompanyNews(ticker),
      getCandles(ticker, "D")
    ]);

    return NextResponse.json({
      quote,
      profile,
      news,
      candles
    });
  } catch (error) {
    console.error("Backend Error Fetching Finnhub Data:", error);
    return NextResponse.json({ error: "Failed to fetch market data" }, { status: 500 });
  }
}
