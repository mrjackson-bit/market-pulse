'use client'
import { StockAsset } from '@/lib/types'

interface Props {
  stocks: StockAsset[]
  loading: boolean
}

export default function StockList({ stocks, loading }: Props) {
  if (loading) return <div className="loading">Loading stocks...</div>
  if (!stocks.length) return <div className="empty">No stock data available</div>

  return (
    <div>
      {stocks.map((s) => {
        const pos = s.change >= 0
        return (
          <div key={s.symbol} className="asset-row">
            <div className="asset-icon" style={{ background: '#4d9fff22', color: '#4d9fff' }}>
              {s.symbol.substring(0, 3)}
            </div>
            <div className="asset-name">
              <div className="sym">{s.symbol}</div>
              <div className="full">{s.name}</div>
            </div>
            <div className="asset-price">
              <div className="price">${s.price?.toFixed(2)}</div>
              <div className={`change ${pos ? 'pos' : 'neg'}`}>
                {pos ? '+' : ''}{s.change?.toFixed(2)}%
              </div>
            </div>
            <div className="stat-pills">
              <span>H ${s.high?.toFixed(2)}</span>
              <span>L ${s.low?.toFixed(2)}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}