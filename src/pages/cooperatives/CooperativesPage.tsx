import { useQuery } from '@tanstack/react-query'
import { getCooperative } from '../../api/cooperatives'

const COOPERATIVE_ID = 'c102004c-5778-4714-b408-dd8beac28382'

export default function CooperativesPage() {
  const { data: coop, isLoading, error } = useQuery({
    queryKey: ['cooperative', COOPERATIVE_ID],
    queryFn: () => getCooperative(COOPERATIVE_ID),
  })

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Cooperative Savings</h2>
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
          {/* Header card */}
          <div className="bg-emerald-700 rounded-xl p-6 text-white">
            <h3 className="text-xl font-bold">{coop.name}</h3>
            <p className="text-emerald-200 text-sm mt-1">{coop.description}</p>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Total Balance', value: `₦${coop.totalBalanceNaira.toLocaleString()}` },
                { label: 'Members', value: coop.memberCount },
                { label: 'Contributions', value: coop.contributionCount },
                { label: 'Pending Withdrawals', value: coop.pendingWithdrawals },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-emerald-300 text-xs">{label}</p>
                  <p className="text-white font-bold text-xl mt-0.5">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Members list */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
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
                      font-semibold text-sm">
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
                  {member.id === coop.treasurerMemberId && (
                    <span className="text-xs bg-amber-100 text-amber-700
                      font-medium px-2.5 py-1 rounded-full">
                      Treasurer
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Recent contributions */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h4 className="font-semibold text-gray-800 mb-4">
              Recent Contributions
            </h4>
            {coop.recentContributions.length === 0 ? (
              <p className="text-gray-400 text-sm">No contributions yet.</p>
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
                        {new Date(contribution.recordedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <p className="text-emerald-700 font-semibold">
                      ₦{contribution.amountNaira.toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}