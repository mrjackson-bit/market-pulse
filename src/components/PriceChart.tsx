'use client'
import { useEffect, useRef } from 'react'
import { Chart, registerables } from 'chart.js'

Chart.register(...registerables)

interface Props {
  coinId: string
  days: number
}

export default function PriceChart({ coinId, days }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const chartRef = useRef<Chart | null>(null)

  useEffect(() => {
    if (!coinId) return

    const fetchChart = async () => {
      try {
        const res = await fetch(
          `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`
        )
        const data = await res.json()
        const prices: number[][] = data.prices
        const labels = prices.map((p) => {
          const d = new Date(p[0])
          return days <= 1
            ? d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            : d.toLocaleDateString([], { month: 'short', day: 'numeric' })
        })
        const vals = prices.map((p) => p[1])
        const isPos = vals[vals.length - 1] >= vals[0]
        const color = isPos ? '#00ff9d' : '#ff4d6d'

        if (chartRef.current) {
          chartRef.current.destroy()
        }
        if (!canvasRef.current) return

        chartRef.current = new Chart(canvasRef.current, {
          type: 'line',
          data: {
            labels,
            datasets: [{
              data: vals,
              borderColor: color,
              borderWidth: 1.5,
              pointRadius: 0,
              fill: true,
              backgroundColor: color + '22',
              tension: 0.3
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { display: false },
              y: {
                display: true,
                grid: { color: '#1e1e2e' },
                ticks: {
                  color: '#6b6b8a',
                  font: { size: 10 }
                }
              }
            }
          }
        })
      } catch (e) {
        console.error(e)
      }
    }

    fetchChart()

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy()
      }
    }
  }, [coinId, days])

  return (
    <div style={{ position: 'relative', height: '180px' }}>
      <canvas ref={canvasRef} />
    </div>
  )
}