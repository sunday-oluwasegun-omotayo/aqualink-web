import type { FarmCycle } from '../../types'
import HarvestModal from '../../components/ui/HarvestModal'
import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getFarmCycles, createFarmCycle } from '../../api/farms'

const FARMER_ID = '3fa85f64-5717-4562-b3fc-2c963f66afa6'

const statusColors: Record<string, string> = {
  Active: 'bg-emerald-100 text-emerald-700',
  Harvested: 'bg-blue-100 text-blue-700',
  Lost: 'bg-red-100 text-red-700',
}

interface NewCycleForm {
  species: string
  stockedQuantity: number
  pondSizeSqm: number
  stockedAt: string
  expectedHarvestAt: string
}

export default function FarmsPage() {
  const queryClient = useQueryClient()
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<NewCycleForm>({
    species: '',
    stockedQuantity: 0,
    pondSizeSqm: 0,
    stockedAt: '',
    expectedHarvestAt: '',
  })
const [harvestingCycle, setHarvestingCycle] = useState<FarmCycle | null>(null)
  const { data: cycles, isLoading, error } = useQuery({
    queryKey: ['farms', FARMER_ID],
    queryFn: () => getFarmCycles(FARMER_ID),
  })

  const createMutation = useMutation({
    mutationFn: createFarmCycle,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['farms', FARMER_ID] })
      setShowForm(false)
      setForm({
        species: '',
        stockedQuantity: 0,
        pondSizeSqm: 0,
        stockedAt: '',
        expectedHarvestAt: '',
      })
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    createMutation.mutate({
      farmerId: FARMER_ID,
      species: form.species,
      stockedQuantity: form.stockedQuantity,
      pondSizeSqm: form.pondSizeSqm,
      stockedAt: form.stockedAt,
      expectedHarvestAt: form.expectedHarvestAt || undefined,
    })
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Farm Cycles</h2>
          <p className="text-gray-500 mt-1">
            Manage pond cycles and record harvests
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-5 py-2.5 bg-emerald-700 text-white text-sm
            font-semibold rounded-lg hover:bg-emerald-800 transition-colors"
        >
          {showForm ? 'Cancel' : '+ New Cycle'}
        </button>
      </div>

      {/* New Cycle Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl border border-emerald-200
            shadow-sm p-6 mb-6"
        >
          <h3 className="font-semibold text-gray-800 mb-4">
            Register New Pond Cycle
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Species
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Catfish, Tilapia"
                value={form.species}
                onChange={(e) => setForm({ ...form, species: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stocked Quantity (fish)
              </label>
              <input
                type="number"
                required
                min="1"
                value={form.stockedQuantity || ''}
                onChange={(e) => setForm({
                  ...form,
                  stockedQuantity: Number(e.target.value)
                })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Pond Size (m²)
              </label>
              <input
                type="number"
                required
                min="1"
                step="0.01"
                value={form.pondSizeSqm || ''}
                onChange={(e) => setForm({
                  ...form,
                  pondSizeSqm: Number(e.target.value)
                })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stocking Date
              </label>
              <input
                type="date"
                required
                value={form.stockedAt}
                onChange={(e) => setForm({ ...form, stockedAt: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Expected Harvest Date (optional)
              </label>
              <input
                type="date"
                value={form.expectedHarvestAt}
                onChange={(e) => setForm({
                  ...form,
                  expectedHarvestAt: e.target.value
                })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
              />
            </div>
          </div>

          {createMutation.isError && (
            <p className="text-red-500 text-sm mt-3">
              Failed to create cycle. Please check your inputs.
            </p>
          )}

          <div className="flex gap-3 mt-5">
            <button
              type="submit"
              disabled={createMutation.isPending}
              className="px-6 py-2.5 bg-emerald-700 text-white text-sm
                font-semibold rounded-lg hover:bg-emerald-800
                disabled:opacity-50 transition-colors"
            >
              {createMutation.isPending ? 'Saving...' : 'Register Cycle'}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-6 py-2.5 bg-gray-100 text-gray-700 text-sm
                font-semibold rounded-lg hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {isLoading && (
        <p className="text-gray-400 text-sm">Loading farm cycles...</p>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-600 text-sm">Failed to load farm cycles.</p>
        </div>
      )}

      {cycles && cycles.length === 0 && !showForm && (
        <div className="text-center py-16 bg-white rounded-xl
          border border-gray-100">
          <p className="text-5xl mb-4">🐟</p>
          <p className="text-gray-600 font-medium">No farm cycles yet</p>
          <p className="text-gray-400 text-sm mt-1">
            Click "+ New Cycle" to register your first pond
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
                <div className="flex-1">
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
                      {
                        label: 'Quantity',
                        value: `${cycle.stockedQuantity.toLocaleString()} fish`
                      },
                      {
                        label: 'Pond Size',
                        value: `${cycle.pondSizeSqm} m²`
                      },
                      {
                        label: 'Stocked',
                        value: cycle.stockedAt
                      },
                      {
                        label: 'Expected Harvest',
                        value: cycle.expectedHarvestAt ?? 'Not set'
                      },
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
                    <button
                      onClick={() => setHarvestingCycle(cycle)}
                      className="ml-4 px-4 py-2 bg-amber-500 text-white
                        text-sm font-semibold rounded-lg hover:bg-amber-600
                        transition-colors whitespace-nowrap"
                    >
                      🌾 Record Harvest
                    </button>
                  )}
              </div>
            </div>
          ))}
        </div>
      )}

      {harvestingCycle && (
  <HarvestModal
    cycle={harvestingCycle}
    farmerId={FARMER_ID}
    onClose={() => setHarvestingCycle(null)}
  />
)}
    </div>
  )
}