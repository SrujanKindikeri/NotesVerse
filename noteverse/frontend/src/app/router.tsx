import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { PageLoader } from '@/components/common/PageLoader'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { DashboardLayout } from '@/components/layout/DashboardLayout'

// ─── Auth pages (eager) ───────────────────────────────────────
import LoginPage from '@/pages/auth/LoginPage'
import RegisterPage from '@/pages/auth/RegisterPage'
import ForgotPasswordPage from '@/pages/auth/ForgotPasswordPage'
import ResetPasswordPage from '@/pages/auth/ResetPasswordPage'

// ─── App pages (lazy) ────────────────────────────────────────
const LandingPage      = lazy(() => import('@/pages/LandingPage'))
const DashboardPage    = lazy(() => import('@/pages/dashboard/DashboardPage'))
const NotesPage        = lazy(() => import('@/pages/notes/NotesPage'))
const NoteEditorPage   = lazy(() => import('@/pages/notes/NoteEditorPage'))
const WorkspacePage    = lazy(() => import('@/pages/notes/WorkspacePage'))
const NotebookPage     = lazy(() => import('@/pages/notes/NotebookPage'))
const FavoritesPage    = lazy(() => import('@/pages/notes/FavoritesPage'))
const ArchivePage      = lazy(() => import('@/pages/notes/ArchivePage'))
const TrashPage        = lazy(() => import('@/pages/notes/TrashPage'))
const SearchPage       = lazy(() => import('@/pages/SearchPage'))
const AIPage           = lazy(() => import('@/pages/ai/AIPage'))
const PDFChatPage      = lazy(() => import('@/pages/ai/PDFChatPage'))
const AnalyticsPage    = lazy(() => import('@/pages/AnalyticsPage'))
const ProfilePage      = lazy(() => import('@/pages/settings/ProfilePage'))
const SettingsPage     = lazy(() => import('@/pages/settings/SettingsPage'))
const AdminPage        = lazy(() => import('@/pages/admin/AdminPage'))
const NotFoundPage     = lazy(() => import('@/pages/NotFoundPage'))

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Public landing */}
          <Route path="/landing" element={<LandingPage />} />

          {/* Auth routes */}
          <Route element={<AuthLayout />}>
            <Route path="/login"           element={<LoginPage />} />
            <Route path="/register"        element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password"  element={<ResetPasswordPage />} />
          </Route>

          {/* App routes — all accessible without backend in Phase 2 */}
          <Route element={<DashboardLayout />}>
            <Route path="/"               element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard"      element={<DashboardPage />} />
            <Route path="/notes"          element={<NotesPage />} />
            <Route path="/notes/:id"      element={<NoteEditorPage />} />
            <Route path="/workspaces"     element={<WorkspacePage />} />
            <Route path="/notebooks"      element={<NotebookPage />} />
            <Route path="/favorites"      element={<FavoritesPage />} />
            <Route path="/archive"        element={<ArchivePage />} />
            <Route path="/trash"          element={<TrashPage />} />
            <Route path="/search"         element={<SearchPage />} />
            <Route path="/ai"             element={<AIPage />} />
            <Route path="/ai/pdf"         element={<PDFChatPage />} />
            <Route path="/analytics"      element={<AnalyticsPage />} />
            <Route path="/profile"        element={<ProfilePage />} />
            <Route path="/settings/*"     element={<SettingsPage />} />
            <Route path="/admin/*"        element={<AdminPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
