// ─── Token Storage Keys ───────────────────────────────────────
export const TOKEN_KEYS = {
  ACCESS:  'nv_access_token',
  REFRESH: 'nv_refresh_token',
} as const

// ─── Query Keys ───────────────────────────────────────────────
export const QUERY_KEYS = {
  AUTH: {
    ME: ['auth', 'me'] as const,
  },
  NOTES: {
    ALL:      (params?: Record<string, unknown>) => ['notes', params] as const,
    DETAIL:   (id: string) => ['notes', id] as const,
    VERSIONS: (id: string) => ['notes', id, 'versions'] as const,
  },
  WORKSPACES: {
    ALL:    ['workspaces'] as const,
    DETAIL: (id: string) => ['workspaces', id] as const,
  },
  NOTEBOOKS: {
    ALL:    (workspaceId: string) => ['notebooks', workspaceId] as const,
    DETAIL: (id: string) => ['notebooks', id] as const,
  },
  TAGS: {
    ALL: ['tags'] as const,
  },
  AI: {
    CONVERSATIONS: ['ai', 'conversations'] as const,
    CONVERSATION:  (id: string) => ['ai', 'conversations', id] as const,
  },
  ANALYTICS: {
    DASHBOARD: ['analytics', 'dashboard'] as const,
    ACTIVITY:  ['analytics', 'activity'] as const,
  },
  SEARCH: {
    RESULTS: (q: string) => ['search', q] as const,
  },
} as const

// ─── App Constants ────────────────────────────────────────────
export const APP_NAME = import.meta.env.VITE_APP_NAME || 'NoteVerse'
export const APP_VERSION = import.meta.env.VITE_APP_VERSION || '1.0.0'

export const MAX_FILE_SIZE_MB = 50
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024

export const SUPPORTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml']
export const SUPPORTED_DOC_TYPES   = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
export const SUPPORTED_AUDIO_TYPES = ['audio/mp3', 'audio/mpeg', 'audio/wav', 'audio/ogg', 'audio/m4a']

export const DEBOUNCE_DELAY = 300
export const AUTOSAVE_DELAY = 2000

export const ITEMS_PER_PAGE = 20

export const AI_MODELS = [
  { value: 'llama3', label: 'Llama 3' },
  { value: 'llama3.1', label: 'Llama 3.1' },
  { value: 'llama3.2', label: 'Llama 3.2' },
  { value: 'mistral', label: 'Mistral' },
  { value: 'gemma2', label: 'Gemma 2' },
  { value: 'phi3', label: 'Phi-3' },
] as const
