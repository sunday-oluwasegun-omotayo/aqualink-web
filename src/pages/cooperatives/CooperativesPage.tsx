import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { getCooperative, recordContribution } from '../../api/cooperatives'

const COOPERATIVE_ID = 'c102004c-5778-4714-b408-dd8beac28382'

export default function CooperativesPage() {
  const queryClient = useQueryClient()
  const [showContribForm, setShowContribForm] = useState(false)
  const [contribForm, setContribForm] = useState({
    memberId: '',
    amountNaira: 0,
    cycleMonth: '',
  })

  const { data: coop, isLoading, error } = useQuery({
    queryKey: ['cooperative', COOPERATIVE_ID],
    queryFn: () => getCooperative(COOPERATIVE_ID),
  })

  const contributionMutation = useMutation({
    mutationFn: (data: {
      memberId: string
      amountNaira: number
      cycleMonth: string
    }) => recordContribution(COOPERATIVE_ID, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['cooperative', COOPERATIVE_ID]
      })
      setShowContribForm(false)
      setContribForm({ memberId: '', amountNaira: 0, cycleMonth: '' })
    },
  })

  const handleContribSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    contributionMutation.mutate(contribForm)
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">
          Cooperative Savings
        </h2>
        <p className="text-gray-500 mt-1">
          Group savings, contributions, and withdrawals
        </p>
      </div>

      {isLoading && (
        <p className="text-gray-400 text-sm">Loading cooperative data...</p>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-600 text-sm">
            Failed to load cooperative data.
          </p>
        </div>
      )}

      {coop && (
        <div className="space-y-6">
          {/* Header balance card */}
          <div className="bg-emerald-700 rounded-xl p-6 text-white">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold">{coop.name}</h3>
                <p className="text-emerald-200 text-sm mt-1">
                  {coop.description}
                </p>
              </div>
              <span className="bg-emerald-600 text-emerald-100 text-xs
                font-medium px-3 py-1 rounded-full">
                {coop.status}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                {
                  label: 'Total Balance',
                  value: `₦${coop.totalBalanceNaira.toLocaleString()}`
                },
                { label: 'Members', value: coop.memberCount },
                { label: 'Contributions', value: coop.contributionCount },
                {
                  label: 'Pending Withdrawals',
                  value: coop.pendingWithdrawals
                },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-emerald-300 text-xs">{label}</p>
                  <p className="text-white font-bold text-2xl mt-1">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Members list */}
            <div className="bg-white rounded-xl border border-gray-100
              shadow-sm p-6">
              <h4 className="font-semibold text-gray-800 mb-4">Members</h4>
              <div className="space-y-3">
                {coop.members.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between
                      p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-emerald-100 rounded-full
                        flex items-center justify-center text-emerald-700
                        font-bold text-sm">
                        {member.fullName.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          {member.fullName}
                        </p>
                        <p className="text-xs text-gray-400">
                          {member.phoneNumber}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {member.id === coop.treasurerMemberId && (
                        <span className="text-xs bg-amber-100 text-amber-700
                          font-medium px-2.5 py-1 rounded-full">
                          Treasurer
                        </span>
                      )}
                      <span className={`text-xs font-medium px-2.5 py-1
                        rounded-full ${
                          member.status === 'Active'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-gray-100 text-gray-500'
                        }`}>
                        {member.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contributions */}
            <div className="bg-white rounded-xl border border-gray-100
              shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-gray-800">
                  Recent Contributions
                </h4>
                <button
                  onClick={() => setShowContribForm(!showContribForm)}
                  className="text-xs bg-emerald-700 text-white px-3 py-1.5
                    rounded-lg hover:bg-emerald-800 transition-colors"
                >
                  {showContribForm ? 'Cancel' : '+ Add'}
                </button>
              </div>

              {/* Contribution form */}
              {showContribForm && (
                <form
                  onSubmit={handleContribSubmit}
                  className="bg-emerald-50 rounded-lg p-4 mb-4 space-y-3"
                >
                  <div>
                    <label className="block text-xs font-medium
                      text-gray-700 mb-1">
                      Member
                    </label>
                    <select
                      required
                      value={contribForm.memberId}
                      onChange={(e) => setContribForm({
                        ...contribForm,
                        memberId: e.target.value
                      })}
                      className="w-full px-3 py-2 border border-gray-200
                        rounded-lg text-sm focus:outline-none
                        focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="">Select member</option>
                      {coop.members.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.fullName}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium
                      text-gray-700 mb-1">
                      Amount (₦)
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={contribForm.amountNaira || ''}
                      onChange={(e) => setContribForm({
                        ...contribForm,
                        amountNaira: Number(e.target.value)
                      })}
                      className="w-full px-3 py-2 border border-gray-200
                        rounded-lg text-sm focus:outline-none
                        focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium
                      text-gray-700 mb-1">
                      Cycle Month (e.g. 2026-06)
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="2026-06"
                      value={contribForm.cycleMonth}
                      onChange={(e) => setContribForm({
                        ...contribForm,
                        cycleMonth: e.target.value
                      })}
                      className="w-full px-3 py-2 border border-gray-200
                        rounded-lg text-sm focus:outline-none
                        focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={contributionMutation.isPending}
                    className="w-full py-2 bg-emerald-700 text-white text-sm
                      font-semibold rounded-lg hover:bg-emerald-800
                      disabled:opacity-50 transition-colors"
                  >
                    {contributionMutation.isPending
                      ? 'Saving...'
                      : 'Record Contribution'}
                  </button>
                </form>
              )}

              {coop.recentContributions.length === 0 ? (
                <p className="text-gray-400 text-sm text-center py-4">
                  No contributions yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {coop.recentContributions.map((contribution) => (
                    <div
                      key={contribution.id}
                      className="flex items-center justify-between
                        p-3 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          {contribution.cycleMonth}
                        </p>
                        <p className="text-xs text-gray-400">
                          {new Date(contribution.recordedAt)
                            .toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-emerald-700 font-semibold">
                          ₦{contribution.amountNaira.toLocaleString()}
                        </p>
                        <span className="text-xs bg-emerald-100
                          text-emerald-700 px-2 py-0.5 rounded-full">
                          {contribution.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}