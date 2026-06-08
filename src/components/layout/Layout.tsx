import { Outlet, NavLink } from 'react-router-dom'

export default function Layout() {
  const handleLogout = () => {
    localStorage.removeItem('aqualink_token')
    window.location.href = '/login'
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-emerald-800 text-white flex flex-col">
        <div className="p-6 border-b border-emerald-700">
          <h1 className="text-2xl font-bold">AquaLink</h1>
          <p className="text-emerald-300 text-sm mt-1">Epe Division Platform</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {[
            { to: '/', label: '📊 Dashboard', end: true },
            { to: '/farms', label: '🐟 Farm Cycles' },
            { to: '/cooperatives', label: '🤝 Cooperatives' },
            { to: '/prices', label: '💰 Price Index' },
          ].map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-600 text-white'
                    : 'text-emerald-200 hover:bg-emerald-700 hover:text-white'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-emerald-700">
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 text-sm text-emerald-300
              hover:text-white hover:bg-emerald-700 rounded-lg transition-colors"
          >
            Sign out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}