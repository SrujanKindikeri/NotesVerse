// ─── Notes & Organization Types ──────────────────────────────

export interface Workspace {
  id: string
  name: string
  slug: string
  description?: string
  icon?: string
  color?: string
  owner: string
  members: WorkspaceMember[]
  created_at: string
  updated_at: string
}

export interface WorkspaceMember {
  user: string
  role: 'owner' | 'admin' | 'editor' | 'viewer'
  joined_at: string
}

export interface Notebook {
  id: string
  workspace: string
  name: string
  description?: string
  icon?: string
  color?: string
  order: number
  created_at: string
  updated_at: string
}

export interface Folder {
  id: string
  notebook: string
  parent?: string
  name: string
  icon?: string
  order: number
  children?: Folder[]
  created_at: string
  updated_at: string
}

export interface Tag {
  id: string
  name: string
  slug: string
  color?: string
  notes_count: number
}

export interface Note {
  id: string
  title: string
  content: string            // TipTap JSON
  content_text?: string      // plain text for search
  workspace: string
  notebook?: string
  folder?: string
  tags: Tag[]
  attachments: Attachment[]
  is_favorite: boolean
  is_archived: boolean
  is_trashed: boolean
  is_public: boolean
  emoji?: string
  cover_image?: string
  word_count: number
  reading_time: number       // minutes
  created_at: string
  updated_at: string
  last_edited_by: string
  version: number
}

export interface NoteVersion {
  id: string
  note: string
  content: string
  created_by: string
  created_at: string
  version: number
  change_summary?: string
}

export interface Attachment {
  id: string
  note: string
  file: string
  file_name: string
  file_size: number
  file_type: string
  uploaded_at: string
}

export interface Comment {
  id: string
  note: string
  author: string
  content: string
  parent?: string
  replies?: Comment[]
  created_at: string
  updated_at: string
  is_resolved: boolean
}

export type NoteCreateData = Pick<Note, 'title' | 'workspace'> &
  Partial<Pick<Note, 'content' | 'notebook' | 'folder' | 'emoji'>>

export type NoteUpdateData = Partial<
  Pick<Note, 'title' | 'content' | 'notebook' | 'folder' | 'is_favorite' | 'is_archived' | 'emoji' | 'cover_image'>
> & { tags?: string[] }
