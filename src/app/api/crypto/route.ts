import { NextResponse } from 'next/server'

export async function GET() {
  const res = await fetch(
    'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=30&page=1&sparkline=false&price_change_percentage=24h',
    { next: { revalidate: 60 } }
  )
  const data = await res.json()
  return NextResponse.json(data)
}
 

