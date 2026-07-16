import { motion } from 'framer-motion'
import { Plus, LayoutGrid, List, SlidersHorizontal, FileText } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { NoteCard } from '@/components/common/NoteCard'
import { EmptyState } from '@/components/common/EmptyState'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { dummyNotes, dummyTags } from '@/lib/dummy'
import { Search } from 'lucide-react'

export default function NotesPage() {
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [query, setQuery] = useState('')
  const [selectedTag, setSelectedTag] = useState<string | null>(null)

  const activeNotes = dummyNotes.filter(n => !n.is_trashed && !n.is_archived)
  const filtered = activeNotes.filter(n => {
    const matchQuery = !query || n.title.toLowerCase().includes(query.toLowerCase())
    const matchTag = !selectedTag || n.tags.some(t => t.id === selectedTag)
    return matchQuery && matchTag
  })

  return (
    <ScrollArea className="h-full">
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold font-display">All Notes</h1>
            <p className="text-sm text-muted-foreground mt-0.5">{activeNotes.length} notes</p>
          </div>
          <Link to="/notes/new"><Button className="gap-2"><Plus className="h-4 w-4"/>New Note</Button></Link>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search notes..." icon={<Search className="h-4 w-4"/>} className="sm:max-w-xs" />
          <div className="flex items-center gap-2 ml-auto">
            <Select onValueChange={v => setSelectedTag(v === 'all' ? null : v)}>
              <SelectTrigger className="w-32 h-9"><SelectValue placeholder="All tags"/></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All tags</SelectItem>
                {dummyTags.map(t => <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>)}
              </SelectContent>
            </Select>
            <div className="flex items-center rounded-xl border border-border bg-card overflow-hidden">
              <button onClick={() => setView('grid')} className={`p-2 transition-colors ${view === 'grid' ? 'bg-accent' : 'hover:bg-accent'}`}><LayoutGrid className="h-4 w-4"/></button>
              <button onClick={() => setView('list')} className={`p-2 transition-colors ${view === 'list' ? 'bg-accent' : 'hover:bg-accent'}`}><List className="h-4 w-4"/></button>
            </div>
          </div>
        </div>

        {/* Tag filters */}
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setSelectedTag(null)} className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${!selectedTag ? 'bg-primary text-white border-primary' : 'border-border hover:bg-accent'}`}>All</button>
          {dummyTags.map(tag => (
            <button key={tag.id} onClick={() => setSelectedTag(tag.id === selectedTag ? null : tag.id)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition-colors ${selectedTag === tag.id ? 'text-white border-transparent' : 'border-border hover:bg-accent'}`}
              style={selectedTag === tag.id ? { background: tag.color, borderColor: tag.color } : {}}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: tag.color }}/>
              {tag.name}
            </button>
          ))}
        </div>

        {/* Notes grid/list */}
        {filtered.length === 0 ? (
          <EmptyState icon={FileText} title="No notes found" description={query ? `No notes matching "${query}"` : 'Create your first note to get started.'} action={{ label: 'New Note', onClick: () => {} }} />
        ) : (
          <div className={view === 'grid' ? 'grid sm:grid-cols-2 lg:grid-cols-3 gap-4' : 'space-y-3'}>
            {filtered.map((note, i) => (
              view === 'grid'
                ? <NoteCard key={note.id} note={note} index={i} />
                : <NoteListRow key={note.id} note={note} index={i} />
            ))}
          </div>
        )}
      </div>
    </ScrollArea>
  )
}

function NoteListRow({ note, index }: { note: typeof dummyNotes[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.03 }}
      className="group flex items-center gap-4 rounded-xl border border-border bg-card px-4 py-3 hover:border-primary/20 hover:shadow-soft transition-all"
    >
      <span className="text-xl shrink-0">{note.emoji || '📝'}</span>
      <div className="flex-1 min-w-0">
        <Link to={`/notes/${note.id}`} className="font-medium text-foreground hover:text-primary transition-colors line-clamp-1">{note.title}</Link>
        <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">{note.content_text}</p>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        {note.tags.slice(0, 2).map(t => (
          <Badge key={t.id} variant="secondary" className="text-xs hidden sm:flex">{t.name}</Badge>
        ))}
        <span className="text-xs text-muted-foreground hidden md:block">{note.reading_time} min</span>
      </div>
    </motion.div>
  )
}
