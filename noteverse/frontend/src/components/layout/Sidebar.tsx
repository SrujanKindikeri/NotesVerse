import { AnimatePresence, motion } from 'framer-motion'
import {
  LayoutDashboard, FileText, Sparkles, Search,
  Settings, ChevronLeft, Plus, Star, Archive,
  Trash2, Tag, BookOpen, BarChart2, Bell,
  Shield, FileStack, MessageSquare, ChevronDown,
  Home, User,
} from 'lucide-react'
import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useUIStore } from '@/store/uiStore'
import { dummyUser, dummyWorkspaces } from '@/lib/dummy'
import { cn } from '@/utils/cn'

const mainNav = [
  { label: 'Dashboard',  href: '/dashboard', icon: LayoutDashboard },
  { label: 'All Notes',  href: '/notes',     icon: FileText },
  { label: 'Search',     href: '/search',    icon: Search },
  { label: 'AI Studio',  href: '/ai',        icon: Sparkles },
  { label: 'Analytics',  href: '/analytics', icon: BarChart2 },
]

const libraryNav = [
  { label: 'Favorites',  href: '/favorites', icon: Star },
  { label: 'Notebooks',  href: '/notebooks', icon: BookOpen },
  { label: 'Archive',    href: '/archive',   icon: Archive },
  { label: 'Trash',      href: '/trash',     icon: Trash2 },
]

interface SideNavItemProps {
  href: string; label: string
  icon: React.ComponentType<{ className?: string }>
  collapsed?: boolean; badge?: string | number
}

function SideNavItem({ href, label, icon: Icon, collapsed, badge }: SideNavItemProps) {
  return (
    <NavLink
      to={href}
      className={({ isActive }) =>
        cn('sidebar-item', isActive && 'sidebar-item-active', collapsed && 'justify-center px-0')
      }
      title={collapsed ? label : undefined}
    >
      <Icon className="h-4 w-4 shrink-0" />
      {!collapsed && <span className="flex-1">{label}</span>}
      {!collapsed && badge !== undefined && (
        <span className="ml-auto text-xs bg-primary/10 text-primary px-1.5 py-0.5 rounded-md font-medium">
          {badge}
        </span>
      )}
    </NavLink>
  )
}

export function Sidebar() {
  const { sidebarOpen, sidebarCollapsed, toggleSidebar, setSidebarCollapsed } = useUIStore()
  const [workspacesOpen, setWorkspacesOpen] = useState(true)
  const navigate = useNavigate()

  return (
    <AnimatePresence>
      {sidebarOpen && (
        <>
          {/* Mobile overlay */}
          <motion.div
            className="fixed inset-0 z-20 bg-black/40 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={toggleSidebar}
          />

          <motion.aside
            className={cn(
              'fixed left-0 top-0 z-30 flex h-screen flex-col bg-card border-r border-border',
              'lg:static lg:z-auto',
              sidebarCollapsed ? 'w-[72px]' : 'w-[260px]',
            )}
            initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
            transition={{ type: 'spring', damping: 26, stiffness: 260 }}
          >
            {/* Header */}
            <div className="flex h-[60px] items-center justify-between px-3 border-b border-border shrink-0">
              {!sidebarCollapsed && (
                <div className="flex items-center gap-2.5 px-1">
                  <div className="h-8 w-8 rounded-lg bg-gradient-brand flex items-center justify-center shadow-glow">
                    <span className="text-white font-bold text-sm font-display">N</span>
                  </div>
                  <span className="font-semibold font-display text-foreground">NoteVerse</span>
                </div>
              )}
              <button
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className={cn(
                  'p-1.5 rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground transition-colors',
                  sidebarCollapsed && 'mx-auto',
                )}
              >
                <ChevronLeft className={cn('h-4 w-4 transition-transform duration-200', sidebarCollapsed && 'rotate-180')} />
              </button>
            </div>

            {/* New Note */}
            <div className="px-3 pt-3 pb-1 shrink-0">
              <button
                onClick={() => navigate('/notes/new')}
                className={cn(
                  'flex items-center gap-2 w-full rounded-xl bg-primary px-3 py-2.5 text-sm font-medium text-white hover:bg-primary/90 active:scale-[0.98] transition-all',
                  sidebarCollapsed && 'justify-center px-0',
                )}
              >
                <Plus className="h-4 w-4 shrink-0" />
                {!sidebarCollapsed && <span>New Note</span>}
              </button>
            </div>

            {/* Nav */}
            <ScrollArea className="flex-1 px-3 py-1">
              {/* Main */}
              <div className="space-y-0.5 mb-4">
                {!sidebarCollapsed && (
                  <p className="px-3 mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/60">Main</p>
                )}
                {mainNav.map(item => <SideNavItem key={item.href} collapsed={sidebarCollapsed} {...item} />)}
              </div>

              {/* Workspaces */}
              {!sidebarCollapsed && (
                <div className="mb-4">
                  <button
                    onClick={() => setWorkspacesOpen(v => !v)}
                    className="flex w-full items-center gap-1 px-3 mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/60 hover:text-muted-foreground transition-colors"
                  >
                    <span>Workspaces</span>
                    <ChevronDown className={cn('h-3 w-3 ml-auto transition-transform', workspacesOpen && 'rotate-180')} />
                  </button>
                  <AnimatePresence>
                    {workspacesOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }} className="overflow-hidden space-y-0.5"
                      >
                        {dummyWorkspaces.map(ws => (
                          <NavLink
                            key={ws.id}
                            to={`/workspaces?id=${ws.id}`}
                            className={({ isActive }) => cn('sidebar-item', isActive && 'sidebar-item-active')}
                          >
                            <span className="text-base leading-none">{ws.icon}</span>
                            <span className="flex-1 truncate">{ws.name}</span>
                            <span className="text-xs text-muted-foreground">{ws.notes_count}</span>
                          </NavLink>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* Library */}
              <div className="space-y-0.5">
                {!sidebarCollapsed && (
                  <p className="px-3 mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/60">Library</p>
                )}
                {libraryNav.map(item => <SideNavItem key={item.href} collapsed={sidebarCollapsed} {...item} />)}
              </div>
            </ScrollArea>

            {/* Footer */}
            <div className="border-t border-border px-3 py-3 space-y-0.5 shrink-0">
              <SideNavItem href="/ai/pdf"       label="PDF Chat"      icon={FileStack}      collapsed={sidebarCollapsed} />
              <SideNavItem href="/notifications" label="Notifications" icon={Bell}           collapsed={sidebarCollapsed} badge={3} />
              {dummyUser.is_staff && <SideNavItem href="/admin" label="Admin" icon={Shield} collapsed={sidebarCollapsed} />}
              <SideNavItem href="/settings"     label="Settings"      icon={Settings}       collapsed={sidebarCollapsed} />

              {/* User */}
              {!sidebarCollapsed && (
                <NavLink
                  to="/profile"
                  className="mt-2 flex items-center gap-2.5 rounded-xl px-3 py-2 hover:bg-accent cursor-pointer transition-colors"
                >
                  <div className="h-7 w-7 rounded-full bg-gradient-brand flex items-center justify-center shrink-0 text-white text-xs font-semibold">
                    {dummyUser.full_name[0]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate">{dummyUser.full_name}</p>
                    <p className="text-xs text-muted-foreground truncate">{dummyUser.email}</p>
                  </div>
                </NavLink>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
