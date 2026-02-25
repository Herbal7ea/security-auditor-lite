import { NavLink, Outlet } from 'react-router-dom'
import { Shield, LayoutDashboard, ScanSearch, FileText, Wrench } from 'lucide-react'

const nav = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/scanner', icon: ScanSearch, label: 'Scanner Results' },
  { to: '/report', icon: FileText, label: 'Report' },
  { to: '/remediation', icon: Wrench, label: 'Remediation' },
]

export default function Layout() {
  return (
    <div className="flex h-screen bg-muted/30">
      <aside className="w-64 border-r border-border bg-card flex flex-col">
        <div className="flex items-center gap-2 px-6 py-5 border-b border-border">
          <Shield className="h-7 w-7 text-primary" />
          <span className="font-bold text-lg">Security Auditor</span>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {nav.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="px-6 py-4 border-t border-border text-xs text-muted-foreground">
          Acme Corp • Free Plan
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}
