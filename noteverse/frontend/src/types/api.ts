// ─── Generic API Response Types ──────────────────────────────

export interface ApiResponse<T = unknown> {
  data: T
  message?: string
  status: number
}

export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export interface ApiError {
  status: number
  message: string
  errors?: Record<string, string[]>
  detail?: string
}

export interface PaginationParams {
  page?: number
  page_size?: number
  ordering?: string
  search?: string
}
