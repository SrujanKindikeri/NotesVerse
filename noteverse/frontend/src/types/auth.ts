// ─── Auth Types ───────────────────────────────────────────────

export interface User {
  id: string
  email: string
  username: string
  full_name: string
  avatar?: string
  bio?: string
  is_staff: boolean
  is_active: boolean
  date_joined: string
  last_login?: string
  profile: UserProfile
}

export interface UserProfile {
  id: string
  theme: 'light' | 'dark' | 'system'
  language: string
  font_size: 'sm' | 'md' | 'lg'
  editor_mode: 'rich' | 'markdown'
  ai_model: string
  notification_preferences: NotificationPreferences
  storage_used: number
  storage_limit: number
}

export interface NotificationPreferences {
  email_reminders: boolean
  push_notifications: boolean
  shared_notes: boolean
  comments: boolean
  ai_completion: boolean
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  email: string
  username: string
  full_name: string
  password: string
  confirm_password: string
}

export interface AuthTokens {
  access: string
  refresh: string
}

export interface PasswordResetRequest {
  email: string
}

export interface PasswordResetConfirm {
  token: string
  uid: string
  new_password: string
  confirm_password: string
}

export interface ChangePasswordData {
  current_password: string
  new_password: string
  confirm_password: string
}
