import { Menu, Search, Sun, Moon, Monitor, Bell, Plus, Command } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '@/components/common/ThemeProvider'
import { useUIStore } from '@/store/uiStore'
import { dummyUser } from '@/lib/dummy'
import { cn } from '@/utils/cn'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

export function TopBar() {
  const { toggleSidebar } = useUIStore()
  const { theme, setTheme } = useTheme()
  const navigate = useNavigate()

  const cycleTheme = () => {
    const next = theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light'
    setTheme(next)
  }

  const ThemeIcon = theme === 'light' ? Sun : theme === 'dark' ? Moon : Monitor

  return (
    <header className="flex h-[60px] items-center justify-between border-b border-border bg-card/80 backdrop-blur-sm px-4 shrink-0 sticky top-0 z-10">
      {/* Left */}
      <div className="flex items-center gap-2">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
          aria-label="Toggle sidebar"
        >
          <Menu className="h-4 w-4" />
        </button>

        {/* Search bar */}
        <button
          onClick={() => navigate('/search')}
          className="hidden sm:flex items-center gap-2 rounded-xl bg-muted/60 px-3 py-1.5 text-sm text-muted-foreground hover:bg-muted transition-colors min-w-[220px] group"
        >
          <Search className="h-3.5 w-3.5" />
          <span>Search notes...</span>
          <span className="ml-auto flex items-center gap-0.5 opacity-60 group-hover:opacity-100 transition-opacity">
            <kbd className="text-[10px] bg-background rounded px-1 py-0.5 border border-border font-mono">⌘</kbd>
            <kbd className="text-[10px] bg-background rounded px-1 py-0.5 border border-border font-mono">K</kbd>
          </span>
        </button>
      </div>

      {/* Right */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => navigate('/notes/new')}
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-colors mr-1"
        >
          <Plus className="h-3.5 w-3.5" />
          New Note
        </button>

        <button
          onClick={cycleTheme}
          className="p-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
          aria-label="Toggle theme"
        >
          <ThemeIcon className="h-4 w-4" />
        </button>

        <button
          onClick={() => navigate('/notifications')}
          className="relative p-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary ring-2 ring-card" />
        </button>

        {/* User menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="ml-1">
              <Avatar className="h-8 w-8 ring-2 ring-border hover:ring-primary/40 transition-all cursor-pointer">
                <AvatarFallback>{dummyUser.full_name[0]}</AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div>
                <p className="font-medium">{dummyUser.full_name}</p>
                <p className="text-xs text-muted-foreground font-normal">{dummyUser.email}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => navigate('/profile')}>Profile</DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate('/settings')}>Settings</DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate('/analytics')}>Analytics</DropdownMenuItem>
            {dummyUser.is_staff && (
              <DropdownMenuItem onClick={() => navigate('/admin')}>Admin Panel</DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => navigate('/login')} className="text-destructive">
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
