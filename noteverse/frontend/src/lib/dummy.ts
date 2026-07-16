// ─── Dummy data for Phase 2 UI ────────────────────────────────

export const dummyUser = {
  id: '1',
  full_name: 'Alex Johnson',
  username: 'alexj',
  email: 'alex@noteverse.app',
  avatar: '',
  bio: 'Building in public. Notes enthusiast.',
  is_staff: true,
  profile: {
    theme: 'system' as const,
    ai_model: 'llama3',
    storage_used: 234 * 1024 * 1024,
    storage_limit: 1024 * 1024 * 1024,
    study_streak: 7,
    notes_count: 142,
    ai_requests: 89,
  },
}

export const dummyWorkspaces = [
  { id: 'ws1', name: 'Personal', icon: '🏠', color: '#5c7cfa', is_personal: true, notes_count: 58 },
  { id: 'ws2', name: 'Work Projects', icon: '💼', color: '#7950f2', is_personal: false, notes_count: 47 },
  { id: 'ws3', name: 'Research', icon: '🔬', color: '#0ca678', is_personal: false, notes_count: 37 },
]

export const dummyTags = [
  { id: 't1', name: 'react', color: '#61dafb' },
  { id: 't2', name: 'design', color: '#a259ff' },
  { id: 't3', name: 'ai', color: '#5c7cfa' },
  { id: 't4', name: 'productivity', color: '#0ca678' },
  { id: 't5', name: 'ideas', color: '#f59f00' },
  { id: 't6', name: 'research', color: '#f03e3e' },
]

export const dummyNotes = [
  {
    id: 'n1', title: 'Getting started with React 19', emoji: '⚛️',
    content_text: 'React 19 introduces the new compiler, use() hook, and server actions...',
    workspace: 'ws1', notebook: 'nb1', is_favorite: true, is_archived: false, is_trashed: false,
    tags: [dummyTags[0], dummyTags[2]], word_count: 842, reading_time: 4,
    created_at: '2026-07-10T09:00:00Z', updated_at: '2026-07-14T15:30:00Z',
  },
  {
    id: 'n2', title: 'Design system foundations', emoji: '🎨',
    content_text: 'A design system is a collection of reusable components guided by clear standards...',
    workspace: 'ws1', notebook: 'nb1', is_favorite: true, is_archived: false, is_trashed: false,
    tags: [dummyTags[1]], word_count: 620, reading_time: 3,
    created_at: '2026-07-08T11:00:00Z', updated_at: '2026-07-13T10:00:00Z',
  },
  {
    id: 'n3', title: 'LLM fine-tuning strategies', emoji: '🤖',
    content_text: 'Fine-tuning large language models requires careful dataset curation...',
    workspace: 'ws3', notebook: 'nb3', is_favorite: false, is_archived: false, is_trashed: false,
    tags: [dummyTags[2], dummyTags[5]], word_count: 1240, reading_time: 6,
    created_at: '2026-07-05T14:00:00Z', updated_at: '2026-07-12T08:00:00Z',
  },
  {
    id: 'n4', title: 'Q3 Planning Notes', emoji: '📋',
    content_text: 'Key goals for Q3: ship NoteVerse v1, grow to 1k users, improve retention...',
    workspace: 'ws2', notebook: 'nb2', is_favorite: false, is_archived: false, is_trashed: false,
    tags: [dummyTags[3]], word_count: 430, reading_time: 2,
    created_at: '2026-07-01T09:00:00Z', updated_at: '2026-07-11T17:00:00Z',
  },
  {
    id: 'n5', title: 'Book Summary: Deep Work', emoji: '📚',
    content_text: 'Deep work is the ability to focus without distraction on cognitively demanding tasks...',
    workspace: 'ws1', notebook: 'nb1', is_favorite: true, is_archived: false, is_trashed: false,
    tags: [dummyTags[3], dummyTags[4]], word_count: 980, reading_time: 5,
    created_at: '2026-06-28T16:00:00Z', updated_at: '2026-07-09T12:00:00Z',
  },
  {
    id: 'n6', title: 'Startup ideas backlog', emoji: '💡',
    content_text: '1. AI-powered journal. 2. Smart recipe planner. 3. Focus music generator...',
    workspace: 'ws1', notebook: 'nb1', is_favorite: false, is_archived: false, is_trashed: false,
    tags: [dummyTags[4]], word_count: 310, reading_time: 2,
    created_at: '2026-06-20T10:00:00Z', updated_at: '2026-07-08T09:00:00Z',
  },
  {
    id: 'n7', title: 'Old meeting notes', emoji: '📝',
    content_text: 'Weekly sync notes from March...',
    workspace: 'ws2', notebook: 'nb2', is_favorite: false, is_archived: true, is_trashed: false,
    tags: [], word_count: 120, reading_time: 1,
    created_at: '2026-03-10T10:00:00Z', updated_at: '2026-03-10T11:00:00Z',
  },
  {
    id: 'n8', title: 'Draft: Blog post', emoji: '✏️',
    content_text: 'This is a draft I no longer need...',
    workspace: 'ws1', notebook: 'nb1', is_favorite: false, is_archived: false, is_trashed: true,
    tags: [], word_count: 80, reading_time: 1,
    created_at: '2026-05-01T10:00:00Z', updated_at: '2026-05-01T10:00:00Z',
  },
]

export const dummyRecentNotes = dummyNotes.filter(n => !n.is_trashed && !n.is_archived).slice(0, 5)
export const dummyFavoriteNotes = dummyNotes.filter(n => n.is_favorite)
export const dummyArchivedNotes = dummyNotes.filter(n => n.is_archived)
export const dummyTrashedNotes = dummyNotes.filter(n => n.is_trashed)

export const dummyAIConversations = [
  { id: 'c1', title: 'Ask about React 19 hooks', updated_at: '2026-07-14T15:00:00Z', messages: 6 },
  { id: 'c2', title: 'Summarize LLM research notes', updated_at: '2026-07-13T11:00:00Z', messages: 4 },
  { id: 'c3', title: 'Generate flashcards for Deep Work', updated_at: '2026-07-11T09:00:00Z', messages: 8 },
]

export const dummyWeeklyActivity = [
  { date: 'Mon', notes: 3 }, { date: 'Tue', notes: 5 }, { date: 'Wed', notes: 2 },
  { date: 'Thu', notes: 7 }, { date: 'Fri', notes: 4 }, { date: 'Sat', notes: 1 }, { date: 'Sun', notes: 6 },
]

export const dummyMonthlyActivity = [
  { week: 'W1', notes: 12 }, { week: 'W2', notes: 18 }, { week: 'W3', notes: 9 }, { week: 'W4', notes: 22 },
]

export const dummyTopTags = [
  { name: 'react', count: 24, color: '#61dafb' },
  { name: 'ai', count: 19, color: '#5c7cfa' },
  { name: 'design', count: 15, color: '#a259ff' },
  { name: 'productivity', count: 13, color: '#0ca678' },
  { name: 'ideas', count: 11, color: '#f59f00' },
]

export const dummyAdminStats = {
  total_users: 1247,
  active_users: 892,
  total_notes: 48320,
  ai_requests_today: 2841,
  storage_used_gb: 128.4,
  new_users_today: 34,
}

export const dummyAdminUsers = [
  { id: 'u1', email: 'alice@example.com', username: 'alice', full_name: 'Alice Smith', is_active: true, is_staff: false, date_joined: '2026-01-15', notes_count: 87 },
  { id: 'u2', email: 'bob@example.com', username: 'bob', full_name: 'Bob Chen', is_active: true, is_staff: false, date_joined: '2026-02-20', notes_count: 34 },
  { id: 'u3', email: 'carol@example.com', username: 'carol', full_name: 'Carol Davis', is_active: false, is_staff: false, date_joined: '2026-03-05', notes_count: 12 },
  { id: 'u4', email: 'dave@example.com', username: 'dave', full_name: 'Dave Wilson', is_active: true, is_staff: true, date_joined: '2026-01-01', notes_count: 156 },
]

export const dummyPDFs = [
  { id: 'p1', title: 'Attention Is All You Need', file_size: 2048000, page_count: 15, is_indexed: true, uploaded_at: '2026-07-10T10:00:00Z' },
  { id: 'p2', title: 'Deep Learning Book Ch.1', file_size: 5120000, page_count: 48, is_indexed: true, uploaded_at: '2026-07-08T14:00:00Z' },
  { id: 'p3', title: 'Annual Report 2025', file_size: 3584000, page_count: 32, is_indexed: false, uploaded_at: '2026-07-12T09:00:00Z' },
]

export const dummyNotebooks = [
  { id: 'nb1', name: 'Personal Notes', workspace: 'ws1', icon: '📓', color: '#5c7cfa', notes_count: 38, folders_count: 4 },
  { id: 'nb2', name: 'Work', workspace: 'ws2', icon: '💼', color: '#7950f2', notes_count: 47, folders_count: 6 },
  { id: 'nb3', name: 'Research Papers', workspace: 'ws3', icon: '🔬', color: '#0ca678', notes_count: 37, folders_count: 3 },
]

export const dummySearchResults = dummyNotes.slice(0, 4)

export const dummyFlashcards = [
  { id: 'f1', front: 'What is the React Compiler?', back: 'A build-time optimizer that automatically memoizes components and hooks, eliminating need for manual useMemo/useCallback.', difficulty: 1 },
  { id: 'f2', front: 'What is Deep Work?', back: 'Professional activity performed in a state of distraction-free concentration that pushes cognitive capabilities to their limit.', difficulty: 2 },
  { id: 'f3', front: 'What is RAG?', back: 'Retrieval-Augmented Generation — a technique that augments LLM responses with retrieved context from a knowledge base.', difficulty: 1 },
]
