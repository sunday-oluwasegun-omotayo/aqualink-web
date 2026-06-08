import { useQuery } from '@tanstack/react-query'
import { getFarmCycles } from '../../api/farms'

const FARMER_ID = '3fa85f64-5717-4562-b3fc-2c963f66afa6'

const statusColors: Record<string, string> = {
  Active: 'bg-emerald-100 text-emerald-700',
  Harvested: 'bg-blue-100 text-blue-700',
  Lost: 'bg-red-100 text-red-700',
}

export default function FarmsPage() {
  const { data: cycles, isLoading, error } = useQuery({
    queryKey: ['farms', FARMER_ID],
    queryFn: () => getFarmCycles(FARMER_ID),
  })

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Farm Cycles</h2>
          <p className="text-gray-500 mt-1">
            Manage pond cycles and record harvests
          </p>
        </div>
        <button className="px-5 py-2.5 bg-emerald-700 text-white text-sm
          font-semibold rounded-lg hover:bg-emerald-800 transition-colors">
          + New Cycle
        </button>
      </div>

      {isLoading && (
        <p className="text-gray-400 text-sm">Loading farm cycles...</p>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-600 text-sm">Failed to load farm cycles.</p>
        </div>
      )}

      {cycles && cycles.length === 0 && (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
          <p className="text-5xl mb-4">🐟</p>
          <p className="text-gray-600 font-medium">No farm cycles yet</p>
          <p className="text-gray-400 text-sm mt-1">
            Create your first pond cycle to get started
          </p>
        </div>
      )}

      {cycles && cycles.length > 0 && (
        <div className="grid gap-4">
          {cycles.map((cycle) => (
            <div
              key={cycle.id}
              className="bg-white rounded-xl border border-gray-100
                shadow-sm p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold text-gray-800 text-lg">
                      {cycle.species}
                    </h3>
                    <span className={`text-xs font-medium px-2.5 py-1
                      rounded-full ${statusColors[cycle.status]}`}>
                      {cycle.status}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { label: 'Quantity', value: `${cycle.stockedQuantity.toLocaleString()} fish` },
                      { label: 'Pond Size', value: `${cycle.pondSizeSqm} m²` },
                      { label: 'Stocked', value: cycle.stockedAt },
                      { label: 'Expected Harvest', value: cycle.expectedHarvestAt ?? 'Not set' },
                    ].map(({ label, value }) => (
                      <div key={label}>
                        <p className="text-xs text-gray-400">{label}</p>
                        <p className="text-sm font-medium text-gray-700 mt-0.5">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {cycle.status === 'Active' && (
                  <button className="px-4 py-2 bg-amber-100 text-amber-700
                    text-sm font-medium rounded-lg hover:bg-amber-200
                    transition-colors whitespace-nowrap">
                    Record Harvest
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}