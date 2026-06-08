import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { getCurrentPrices } from '../../api/prices'

const MARKETS = [
  'All Markets',
  'Epe Fish Market',
  'Lagos Island Market',
  'Mile 12 Market',
]

export default function PricesPage() {
  const [selectedMarket, setSelectedMarket] = useState('All Markets')

  const { data: prices, isLoading, refetch } = useQuery({
    queryKey: ['prices', 'current', selectedMarket],
    queryFn: () =>
      getCurrentPrices(
        selectedMarket === 'All Markets' ? undefined : selectedMarket
      ),
  })

  return (
    <div className="p-8">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Price Intelligence
          </h2>
          <p className="text-gray-500 mt-1">
            Today's fish prices across Epe and Lagos markets
          </p>
        </div>
        <button
          onClick={() => refetch()}
          className="px-4 py-2 text-sm bg-gray-100 text-gray-600
            rounded-lg hover:bg-gray-200 transition-colors"
        >
          ↻ Refresh
        </button>
      </div>

      {/* 6am job info banner */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl
        p-4 mb-6 flex items-start gap-3">
        <span className="text-2xl">⏰</span>
        <div>
          <p className="text-sm font-medium text-amber-800">
            Daily SMS Alert — 6:00 AM
          </p>
          <p className="text-xs text-amber-600 mt-0.5">
            Every morning at 6am, today's prices are automatically sent
            via SMS to all registered farmers in Epe Division.
            Powered by Hangfire + Termii.
          </p>
        </div>
      </div>

      {/* Market filter */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {MARKETS.map((market) => (
          <button
            key={market}
            onClick={() => setSelectedMarket(market)}
            className={`px-4 py-2 text-sm font-medium rounded-lg
              transition-colors ${
                selectedMarket === market
                  ? 'bg-emerald-700 text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
          >
            {market}
          </button>
        ))}
      </div>

      {isLoading && (
        <p className="text-gray-400 text-sm">Loading price data...</p>
      )}

      {prices && prices.length === 0 && (
        <div className="text-center py-16 bg-white rounded-xl
          border border-gray-100">
          <p className="text-5xl mb-4">📊</p>
          <p className="text-gray-600 font-medium">
            No prices submitted today
          </p>
          <p className="text-gray-400 text-sm mt-1 max-w-sm mx-auto">
            Field agents submit market prices each morning before 6am.
            The Hangfire job then sends them to all registered farmers via SMS.
          </p>
        </div>
      )}

      {prices && prices.length > 0 && (
        <>
          {/* Summary row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl border border-gray-100
              shadow-sm p-4">
              <p className="text-xs text-gray-400">Markets covered</p>
              <p className="text-2xl font-bold text-gray-800 mt-1">
                {new Set(prices.map((p) => p.market)).size}
              </p>
            </div>
            <div className="bg-white rounded-xl border border-gray-100
              shadow-sm p-4">
              <p className="text-xs text-gray-400">Commodities</p>
              <p className="text-2xl font-bold text-gray-800 mt-1">
                {new Set(prices.map((p) => p.commodity)).size}
              </p>
            </div>
            <div className="bg-white rounded-xl border border-gray-100
              shadow-sm p-4">
              <p className="text-xs text-gray-400">Avg price/kg</p>
              <p className="text-2xl font-bold text-emerald-700 mt-1">
                ₦{Math.round(
                  prices.reduce((sum, p) => sum + p.priceNairaPerKg, 0) /
                  prices.length
                ).toLocaleString()}
              </p>
            </div>
            <div className="bg-white rounded-xl border border-gray-100
              shadow-sm p-4">
              <p className="text-xs text-gray-400">Last updated</p>
              <p className="text-sm font-bold text-gray-800 mt-1">
                {prices[0]?.priceDate}
              </p>
            </div>
          </div>

          {/* Price cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {prices.map((price, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-gray-100
                  shadow-sm p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-800 text-lg">
                      {price.commodity}
                    </h3>
                    <p className="text-gray-500 text-sm mt-0.5">
                      {price.market}
                    </p>
                  </div>
                  <span className="text-xs bg-emerald-100 text-emerald-700
                    font-medium px-2.5 py-1 rounded-full">
                    {price.priceDate}
                  </span>
                </div>

                <p className="text-3xl font-bold text-emerald-700 mt-4">
                  ₦{price.priceNairaPerKg.toLocaleString()}
                  <span className="text-sm font-normal text-gray-400">
                    /kg
                  </span>
                </p>

                <div className="mt-4">
                  <div className="flex items-center justify-between
                    text-xs text-gray-400 mb-1">
                    <span>Confidence score</span>
                    <span>
                      {(price.confidenceScore * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full">
                    <div
                      className="h-1.5 bg-emerald-500 rounded-full
                        transition-all"
                      style={{
                        width: `${price.confidenceScore * 100}%`
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}