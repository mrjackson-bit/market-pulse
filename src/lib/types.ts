export interface CryptoAsset {
  id: string
  symbol: string
  name: string
  current_price: number
  price_change_percentage_24h: number
  market_cap: number
  total_volume: number
  high_24h: number
  low_24h: number
  ath: number
  circulating_supply: number
  market_cap_rank: number
  image: string
}

export interface StockAsset {
  symbol: string
  name: string
  price: number
  change: number
  high: number
  low: number
  open: number
  prevClose: number
}