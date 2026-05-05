'use client'
import { useState, useEffect, useCallback } from 'react'
import AssetList from '@/components/AssetList'
import StockList from '@/components/StockList'
import Watchlist from '@/components/Watchlist'
import PriceChart from '@/components/PriceChart'
import { CryptoAsset, StockAsset } from '@/lib/types'
import { formatPrice, formatMarketCap, formatChange } from '@/lib/utils'

type Tab = 'crypto' | 'stocks' | 'watchlist'
type Range = 1 | 7 | 30 | 365

export default function Home() {
  const [tab, setTab] = useState<Tab>('crypto')
  const [assets, setAssets] = useState<CryptoAsset[]>([])
  const [stocks, setStocks] = useState<StockAsset[]>([])
  const [watchlist, setWatchlist] = useState<string[]>([])
  const [selected, setSelected] = useState<CryptoAsset | null>(null)
  const [search, setSearch] = useState('')
  const [range, setRange] = useState<Range>(1)
  const [cryptoLoading, setCryptoLoading] = useState(true)
  const [stockLoading, setStockLoading] = useState(false)
  const [lastUpdated, setLastUpdated] = useState('')

  const fetchCrypto = useCallback(async () => {
    setCryptoLoading(true)
    try {
      const res = await fetch('/api/crypto')
      const data = await res.json()
      setAssets(data)
      setLastUpdated(new Date().toLocaleTimeString())
    } catch (e) { console.error(e) }
    finally { setCryptoLoading(false) }
  }, [])

  const fetchStocks = useCallback(async () => {
    setStockLoading(true)
    try {
      const res = await fetch('/api/stocks')
      const data = await res.json()
      setStocks(data)
    } catch (e) { console.error(e) }
    finally { setStockLoading(false) }
  }, [])

  useEffect(() => {
  fetchCrypto().catch(console.error)
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [])

useEffect(() => {
  if (tab === 'stocks' && !stocks.length) {
    fetchStocks().catch(console.error)
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [tab])

  const filtered = assets.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.symbol.toLowerCase().includes(search.toLowerCase())
  )

  const toggleWatch = (id: string) => {
    setWatchlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  const selectAsset = (id: string) => {
    const a = assets.find(x => x.id === id)
    if (a) { setSelected(a); setRange(1) }
  }

  return (
    <div className="app">
      <div className="header">
        <div className="logo">Market<span>Pulse</span></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '11px', color: 'var(--muted)' }}>{lastUpdated ? `Updated ${lastUpdated}` : ''}</span>
          <div className="tabs">
            {(['crypto', 'stocks', 'watchlist'] as Tab[]).map(t => (
              <button key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {tab === 'crypto' && (
        <>
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search coins... (BTC, ETH, SOL)"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button className="btn btn-accent" onClick={fetchCrypto}>↻ Refresh</button>
          </div>
          <div className="grid">
            <div className="card">
              <div className="section-title">Top Assets</div>
              {cryptoLoading
                ? <div className="loading">Fetching live prices...</div>
                : <AssetList assets={filtered} watchlist={watchlist} onSelect={selectAsset} onToggleWatch={toggleWatch} />
              }
            </div>
            <div className="detail-panel">
              <div className="card">
                {selected ? (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <div style={{ fontSize: '11px', color: 'var(--muted)' }}>{selected.name}</div>
                        <div className="price-big">${formatPrice(selected.current_price)}</div>
                        <span className={`badge ${selected.price_change_percentage_24h >= 0 ? 'badge-green' : 'badge-red'}`}>
                          {formatChange(selected.price_change_percentage_24h)} 24h
                        </span>
                      </div>
                      <button
                        className={`watch-btn ${watchlist.includes(selected.id) ? 'active' : ''}`}
                        style={{ fontSize: '22px' }}
                        onClick={() => toggleWatch(selected.id)}
                      >
                        {watchlist.includes(selected.id) ? '★' : '☆'}
                      </button>
                    </div>
                    <div className="range-tabs" style={{ marginTop: '14px' }}>
                      {([1, 7, 30, 365] as Range[]).map(r => (
                        <button key={r} className={`range-tab ${range === r ? 'active' : ''}`} onClick={() => setRange(r)}>
                          {r === 1 ? '1D' : r === 7 ? '7D' : r === 30 ? '30D' : '1Y'}
                        </button>
                      ))}
                    </div>
                    <PriceChart coinId={selected.id} days={range} />
                    <div className="stats-grid">
                      <div className="stat"><div className="label">Market Cap</div><div className="val">{formatMarketCap(selected.market_cap)}</div></div>
                      <div className="stat"><div className="label">24h Volume</div><div className="val">{formatMarketCap(selected.total_volume)}</div></div>
                      <div className="stat"><div className="label">24h High</div><div className="val">${formatPrice(selected.high_24h)}</div></div>
                      <div className="stat"><div className="label">24h Low</div><div className="val">${formatPrice(selected.low_24h)}</div></div>
                      <div className="stat"><div className="label">ATH</div><div className="val">${formatPrice(selected.ath)}</div></div>
                      <div className="stat"><div className="label">Circulating</div><div className="val">{(selected.circulating_supply / 1e6).toFixed(1)}M</div></div>
                    </div>
                  </>
                ) : (
                  <div className="empty">Select an asset to view details</div>
                )}
              </div>
              <div className="card-sm">
                <div className="section-title">Watchlist</div>
                <Watchlist assets={assets} watchlist={watchlist} onSelect={selectAsset} onRemove={toggleWatch} />
              </div>
            </div>
          </div>
        </>
      )}

      {tab === 'stocks' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div className="section-title" style={{ margin: 0 }}>US Equities</div>
            <button className="btn btn-accent" onClick={fetchStocks}>↻ Refresh</button>
          </div>
          <StockList stocks={stocks} loading={stockLoading} />
        </div>
      )}

      {tab === 'watchlist' && (
        <div className="card">
          <div className="section-title">Your Watchlist</div>
          <Watchlist assets={assets} watchlist={watchlist} onSelect={(id) => { setTab('crypto'); selectAsset(id) }} onRemove={toggleWatch} />
        </div>
      )}
    </div>
  )
}