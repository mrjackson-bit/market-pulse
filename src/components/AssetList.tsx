'use client'
import { CryptoAsset } from '@/lib/types'
import { formatPrice, formatChange } from '@/lib/utils'

interface Props {
  assets: CryptoAsset[]
  watchlist: string[]
  onSelect: (id: string) => void
  onToggleWatch: (id: string) => void
}

const COLORS = ['#00ff9d','#4d9fff','#ffb830','#ff4d6d','#a78bfa','#34d399','#f87171','#60a5fa','#fbbf24','#c084fc']

export default function AssetList({ assets, watchlist, onSelect, onToggleWatch }: Props) {
  return (
    <div>
      {assets.map((a, i) => {
        const pos = a.price_change_percentage_24h >= 0
        const inWatch = watchlist.includes(a.id)
        const color = COLORS[i % COLORS.length]
        return (
          <div key={a.id} className="asset-row" onClick={() => onSelect(a.id)}>
            <div className="asset-icon" style={{ background: color + '22', color }}>
              {a.symbol.substring(0, 3).toUpperCase()}
            </div>
            <div className="asset-name">
              <div className="sym">{a.symbol.toUpperCase()} <span className="rank">#{a.market_cap_rank}</span></div>
              <div className="full">{a.name}</div>
            </div>
            <div className="asset-price">
              <div className="price">${formatPrice(a.current_price)}</div>
              <div className={`change ${pos ? 'pos' : 'neg'}`}>{formatChange(a.price_change_percentage_24h)}</div>
            </div>
            <button
              className={`watch-btn ${inWatch ? 'active' : ''}`}
              onClick={e => { e.stopPropagation(); onToggleWatch(a.id) }}
            >
              {inWatch ? '★' : '☆'}
            </button>
          </div>
        )
      })}
    </div>
  )
}