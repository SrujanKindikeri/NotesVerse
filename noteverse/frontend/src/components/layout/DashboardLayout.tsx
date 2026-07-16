import { Outlet } from 'react-router-dom'

import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'
import { useUIStore } from '@/store/uiStore'

export function DashboardLayout() {
  const { sidebarOpen, sidebarCollapsed } = useUIStore()

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div
        className="flex flex-1 flex-col overflow-hidden transition-all duration-200"
        style={{
          marginLeft: sidebarOpen
            ? sidebarCollapsed ? '72px' : 'var(--sidebar-width)'
            : '0',
        }}
      >
        <TopBar />
        <main className="flex-1 overflow-y-auto">
          <div className="h-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
