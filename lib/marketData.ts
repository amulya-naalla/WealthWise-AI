// Market Data Service — WealthWise AI
// Integrates: mfapi.in (MF NAVs), CoinGecko (Crypto), simulated NSE/Gold prices

export interface CryptoPrice {
  id: string;
  symbol: string;
  name: string;
  priceINR: number;
  change24h: number;
  change24hPct: number;
}

export interface MFNav {
  schemeCode: string;
  schemeName: string;
  nav: number;
  date: string;
}

// Fetch top crypto prices from CoinGecko (free, no API key needed)
export async function fetchCryptoPrices(): Promise<CryptoPrice[]> {
  try {
    const res = await fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=inr&ids=bitcoin,ethereum,binancecoin,ripple,cardano&order=market_cap_desc&per_page=5&page=1&sparkline=false",
      { next: { revalidate: 300 } }
    );
    if (!res.ok) throw new Error("CoinGecko API error");
    const data = await res.json();
    return data.map((c: any) => ({
      id: c.id,
      symbol: c.symbol.toUpperCase(),
      name: c.name,
      priceINR: c.current_price,
      change24h: c.price_change_24h,
      change24hPct: c.price_change_percentage_24h,
    }));
  } catch {
    // Fallback mock data
    return [
      { id: "bitcoin",  symbol: "BTC", name: "Bitcoin",  priceINR: 4920000, change24h: -45000, change24hPct: -0.91 },
      { id: "ethereum", symbol: "ETH", name: "Ethereum", priceINR: 248000,  change24h: -3200,  change24hPct: -1.27 },
      { id: "binancecoin", symbol: "BNB", name: "BNB",   priceINR: 52800,   change24h: 420,    change24hPct: 0.8 },
    ];
  }
}

// Fetch MF NAV from mfapi.in (free public AMFI data)
export async function fetchMFNav(schemeCode: string): Promise<MFNav | null> {
  try {
    const res = await fetch(`https://api.mfapi.in/mf/${schemeCode}`, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error("mfapi error");
    const data = await res.json();
    return {
      schemeCode,
      schemeName: data.meta?.scheme_name ?? "",
      nav: parseFloat(data.data?.[0]?.nav ?? "0"),
      date: data.data?.[0]?.date ?? "",
    };
  } catch {
    return null;
  }
}

// Simulated live NSE stock prices (in real app: use NSE India API / RapidAPI)
export function getStockPrice(ticker: string): { price: number; change: number; changePct: number } {
  const prices: Record<string, { price: number; change: number; changePct: number }> = {
    RELIANCE:   { price: 3050, change: 24,   changePct: 0.79 },
    HDFCBANK:   { price: 1724, change: -12,  changePct: -0.69 },
    INFY:       { price: 1398, change: -18,  changePct: -1.27 },
    TATAMOTORS: { price: 912,  change: 8.5,  changePct: 0.94 },
    TCS:        { price: 3842, change: -28,  changePct: -0.72 },
    BAJFINANCE: { price: 6920, change: 145,  changePct: 2.14 },
    NIFTY50:    { price: 22547, change: 108, changePct: 0.48 },
    SENSEX:     { price: 74382, change: 310, changePct: 0.42 },
  };
  return prices[ticker] ?? { price: 1000, change: 5, changePct: 0.5 };
}

// Live gold price in INR/gram (simulated — real: goldapi.io)
export function getGoldPrice(): { pricePerGram: number; change: number; changePct: number } {
  return { pricePerGram: 7640, change: 52, changePct: 0.68 };
}
