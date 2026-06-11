import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { recordHarvest } from '../../api/farms'
import type { FarmCycle } from '../../types'

interface Props {
  cycle: FarmCycle
  farmerId: string
  onClose: () => void
}

export default function HarvestModal({ cycle, farmerId, onClose }: Props) {
  const queryClient = useQueryClient()
  const [form, setForm] = useState({
    harvestedWeightKg: '',
    salePricePerKg: '',
    harvestedAt: new Date().toISOString().split('T')[0],
  })

  const mutation = useMutation({
    mutationFn: () =>
      recordHarvest(cycle.id, {
        harvestedWeightKg: Number(form.harvestedWeightKg),
        salePricePerKg: Number(form.salePricePerKg),
        harvestedAt: form.harvestedAt,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['farms', farmerId] })
      onClose()
    },
  })

  const totalValue =
    Number(form.harvestedWeightKg) * Number(form.salePricePerKg)

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center
      justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">

        {/* Header */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-800">
                Record Harvest
              </h3>
              <p className="text-sm text-gray-500 mt-0.5">
                {cycle.species} · {cycle.stockedQuantity.toLocaleString()} fish
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600
                text-xl font-light leading-none"
            >
              ×
            </button>
          </div>
        </div>

        {/* Form */}
        <div className="p-6 space-y-4">

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Harvested Weight (kg)
            </label>
            <input
              type="number"
              required
              min="0.1"
              step="0.1"
              placeholder="e.g. 180.5"
              value={form.harvestedWeightKg}
              onChange={(e) =>
                setForm({ ...form, harvestedWeightKg: e.target.value })
              }
              className="w-full px-4 py-3 border border-gray-200 rounded-xl
                focus:outline-none focus:ring-2 focus:ring-emerald-500
                text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Sale Price per kg (₦)
            </label>
            <input
              type="number"
              required
              min="1"
              step="0.01"
              placeholder="e.g. 1800"
              value={form.salePricePerKg}
              onChange={(e) =>
                setForm({ ...form, salePricePerKg: e.target.value })
              }
              className="w-full px-4 py-3 border border-gray-200 rounded-xl
                focus:outline-none focus:ring-2 focus:ring-emerald-500
                text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Harvest Date
            </label>
            <input
              type="date"
              required
              value={form.harvestedAt}
              onChange={(e) =>
                setForm({ ...form, harvestedAt: e.target.value })
              }
              className="w-full px-4 py-3 border border-gray-200 rounded-xl
                focus:outline-none focus:ring-2 focus:ring-emerald-500
                text-sm"
            />
          </div>

          {/* Live total value calculation */}
          {totalValue > 0 && (
            <div className="bg-emerald-50 border border-emerald-200
              rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-emerald-600 font-medium">
                    Estimated total harvest value
                  </p>
                  <p className="text-xs text-emerald-500 mt-0.5">
                    {form.harvestedWeightKg} kg ×
                    ₦{Number(form.salePricePerKg).toLocaleString()}/kg
                  </p>
                </div>
                <p className="text-2xl font-bold text-emerald-700">
                  ₦{totalValue.toLocaleString()}
                </p>
              </div>
            </div>
          )}

          {mutation.isError && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-3">
              <p className="text-red-600 text-sm">
                Failed to record harvest. Check that this cycle is still
                Active and all values are valid.
              </p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="p-6 pt-0 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-gray-100 text-gray-700 text-sm
              font-semibold rounded-xl hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => mutation.mutate()}
            disabled={
              mutation.isPending ||
              !form.harvestedWeightKg ||
              !form.salePricePerKg ||
              !form.harvestedAt ||
              Number(form.harvestedWeightKg) <= 0 ||
              Number(form.salePricePerKg) <= 0
            }
            className="flex-1 py-3 bg-emerald-700 text-white text-sm
              font-semibold rounded-xl hover:bg-emerald-800
              disabled:opacity-50 transition-colors"
          >
            {mutation.isPending ? 'Recording...' : 'Confirm Harvest'}
          </button>
        </div>

      </div>
    </div>
  )
}