import { useQuery } from '@tanstack/react-query'
import { getCurrentPrices } from '../../api/prices'

export default function PricesPage() {
  const { data: prices, isLoading } = useQuery({
    queryKey: ['prices', 'current'],
    queryFn: () => getCurrentPrices(),
  })

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Price Intelligence</h2>
        <p className="text-gray-500 mt-1">
          Today's fish prices across Epe and Lagos markets
        </p>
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
          <p className="text-gray-400 text-sm mt-1">
            Field agents submit market prices each morning.
            The 6am job sends these to all registered farmers.
          </p>
        </div>
      )}

      {prices && prices.length > 0 && (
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
                  <p className="text-gray-500 text-sm mt-0.5">{price.market}</p>
                </div>
                <span className="text-xs bg-emerald-100 text-emerald-700
                  font-medium px-2.5 py-1 rounded-full">
                  {price.priceDate}
                </span>
              </div>
              <p className="text-3xl font-bold text-emerald-700 mt-4">
                ₦{price.priceNairaPerKg.toLocaleString()}
                <span className="text-sm font-normal text-gray-400">/kg</span>
              </p>
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs
                  text-gray-400 mb-1">
                  <span>Confidence</span>
                  <span>{(price.confidenceScore * 100).toFixed(0)}%</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full">
                  <div
                    className="h-1.5 bg-emerald-500 rounded-full"
                    style={{ width: `${price.confidenceScore * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}