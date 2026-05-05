import { NextResponse } from 'next/server'

const TICKERS = ['AAPL','MSFT','GOOGL','AMZN','META','NVDA','TSLA','AMD','NFLX','SPOT']
const KEY = process.env.FINNHUB_API_KEY

export async function GET() {
  try {
    const results = await Promise.all(
      TICKERS.map(async (sym) => {
        const [quote, profile] = await Promise.all([
          fetch(`https://finnhub.io/api/v1/quote?symbol=${sym}&token=${KEY}`).then(r => r.json()),
          fetch(`https://finnhub.io/api/v1/stock/profile2?symbol=${sym}&token=${KEY}`).then(r => r.json())
        ])
        return {
          symbol: sym,
          name: profile.name || sym,
          price: quote.c,
          change: quote.dp,
          high: quote.h,
          low: quote.l,
          open: quote.o,
          prevClose: quote.pc
        }
      })
    )
    return NextResponse.json(results)
  } catch {
    return NextResponse.json({ error: 'Failed to fetch stocks' }, { status: 500 })
  }
}




