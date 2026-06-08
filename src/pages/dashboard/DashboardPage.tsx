import { useQuery } from '@tanstack/react-query'
import { getCurrentPrices } from '../../api/prices'

export default function DashboardPage() {
  const { data: prices, isLoading } = useQuery({
    queryKey: ['prices', 'current'],
    queryFn: () => getCurrentPrices(),
  })

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
        <p className="text-gray-500 mt-1">
          Welcome to AquaLink — Epe Division Platform
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          { label: 'Active Farm Cycles', value: '—', color: 'emerald' },
          { label: 'Cooperative Balance', value: '—', color: 'blue' },
          { label: "Today's Prices", value: prices?.length ?? '—', color: 'amber' },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <p className="text-sm text-gray-500">{label}</p>
            <p className={`text-3xl font-bold mt-2 text-${color}-600`}>
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Today's price index */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-semibold text-gray-800 mb-4">
          Today's Fish Price Index
        </h3>

        {isLoading ? (
          <p className="text-gray-400 text-sm">Loading prices...</p>
        ) : prices && prices.length > 0 ? (
          <div className="space-y-3">
            {prices.map((price, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-4
                  bg-emerald-50 rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-800">{price.commodity}</p>
                  <p className="text-sm text-gray-500">{price.market}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-emerald-700">
                    ₦{price.priceNairaPerKg.toLocaleString()}/kg
                  </p>
                  <p className="text-xs text-gray-400">{price.priceDate}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-4xl mb-3">📊</p>
            <p className="text-gray-500 text-sm">
              No prices submitted today yet.
            </p>
            <p className="text-gray-400 text-xs mt-1">
              Field agents submit prices each morning.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}