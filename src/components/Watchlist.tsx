'use client'
import { CryptoAsset } from '@/lib/types'
import { formatPrice, formatChange } from '@/lib/utils'

interface Props {
  assets: CryptoAsset[]
  watchlist: string[]
  onSelect: (id: string) => void
  onRemove: (id: string) => void
}

export default function Watchlist({ assets, watchlist, onSelect, onRemove }: Props) {
  const watched = assets.filter(a => watchlist.includes(a.id))

  if (!watched.length) {
    return <div className="empty">Star assets in the Crypto tab to build your watchlist.</div>
  }

  return (
    <div>
      {watched.map(a => {
        const pos = a.price_change_percentage_24h >= 0
        return (
          <div key={a.id} className="asset-row" onClick={() => onSelect(a.id)}>
            <div className="asset-name">
              <div className="sym">{a.symbol.toUpperCase()}</div>
              <div className="full">{a.name}</div>
            </div>
            <div className="asset-price">
              <div className="price">${formatPrice(a.current_price)}</div>
              <div className={`change ${pos ? 'pos' : 'neg'}`}>{formatChange(a.price_change_percentage_24h)}</div>
            </div>
            <button className="watch-btn active" onClick={e => { e.stopPropagation(); onRemove(a.id) }}>★</button>
          </div>
        )
      })}
    </div>
  )
}
