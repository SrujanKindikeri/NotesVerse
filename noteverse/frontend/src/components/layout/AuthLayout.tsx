import { motion } from 'framer-motion'
import { Navigate, Outlet } from 'react-router-dom'

import { useAuthStore } from '@/store/authStore'

export function AuthLayout() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <div className="relative flex min-h-screen">
      {/* Left: Brand panel */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-[55%] relative overflow-hidden bg-gradient-brand">
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-600/80 via-brand-700/60 to-purple-800/80" />
        <div className="relative z-10 flex flex-col justify-between p-12 text-white">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
              <span className="font-bold text-xl font-display">N</span>
            </div>
            <span className="text-xl font-semibold font-display">NoteVerse</span>
          </div>

          {/* Hero text */}
          <div className="space-y-6">
            <motion.h1
              className="text-5xl font-bold leading-tight font-display"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Your AI-Powered
              <br />
              Second Brain
            </motion.h1>
            <motion.p
              className="text-lg text-white/80 max-w-md"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Write, organize, and understand your knowledge with the power of local AI.
              Everything stays private, on your terms.
            </motion.p>
            {/* Feature pills */}
            <motion.div
              className="flex flex-wrap gap-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {['AI Summaries', 'Smart Search', 'Voice Notes', 'PDF Chat', 'Flashcards'].map(
                (feat) => (
                  <span
                    key={feat}
                    className="rounded-full bg-white/15 backdrop-blur px-3 py-1 text-sm font-medium"
                  >
                    {feat}
                  </span>
                ),
              )}
            </motion.div>
          </div>

          <p className="text-sm text-white/50">© {new Date().getFullYear()} NoteVerse. All rights reserved.</p>
        </div>
      </div>

      {/* Right: Auth form */}
      <div className="flex flex-1 items-center justify-center p-6 lg:p-12 bg-background">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="h-8 w-8 rounded-lg bg-gradient-brand flex items-center justify-center">
              <span className="font-bold text-white text-sm">N</span>
            </div>
            <span className="font-semibold font-display">NoteVerse</span>
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
