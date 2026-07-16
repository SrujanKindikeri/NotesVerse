// ─── UI / Component Types ─────────────────────────────────────

export type Theme = 'light' | 'dark' | 'system'

export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

export type Variant = 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'

export interface BreadcrumbItem {
  label: string
  href?: string
}

export interface NavItem {
  label: string
  href: string
  icon?: React.ComponentType<{ className?: string }>
  badge?: string | number
  children?: NavItem[]
  exact?: boolean
}

export interface ModalState {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
  onToggle: () => void
}

export interface TableColumn<T> {
  key: keyof T | string
  label: string
  sortable?: boolean
  width?: string
  render?: (value: unknown, row: T) => React.ReactNode
}

export interface SelectOption {
  value: string
  label: string
  icon?: React.ReactNode
  description?: string
  disabled?: boolean
}

export interface ToastConfig {
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  description?: string
  duration?: number
}
