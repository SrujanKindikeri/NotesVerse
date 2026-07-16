import { motion, AnimatePresence } from 'framer-motion'
import { Search, Sparkles, SlidersHorizontal, Clock, Tag, FileText } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { dummySearchResults, dummyTags } from '@/lib/dummy'
import { formatRelativeTime } from '@/utils/format'

const searchTypes = [
  { id: 'keyword', label: 'Keyword' },
  { id: 'semantic', label: 'Semantic' },
  { id: 'ai', label: 'AI Search' },
]

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('keyword')
  const [searching, setSearching] = useState(false)
  const [results, setResults] = useState(dummySearchResults)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => { inputRef.current?.focus() }, [])

  const handleSearch = (q: string) => {
    setQuery(q)
    if (!q) { setResults(dummySearchResults); return }
    setSearching(true)
    setTimeout(() => {
      setResults(dummySearchResults.filter(n => n.title.toLowerCase().includes(q.toLowerCase()) || n.content_text?.toLowerCase().includes(q.toLowerCase())))
      setSearching(false)
    }, 400)
  }

  return (
    <ScrollArea className="h-full">
      <div className="max-w-3xl mx-auto p-6 space-y-6">
        {/* Search input */}
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground"/>
            <input
              ref={inputRef}
              value={query}
              onChange={e => handleSearch(e.target.value)}
              placeholder="Search your notes..."
              className="w-full h-14 rounded-2xl border border-border bg-card pl-12 pr-4 text-base shadow-soft focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
            />
            {searching && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-1">
                {[0,1,2].map(i=><span key={i} className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce" style={{animationDelay:`${i*0.15}s`}}/>)}
              </div>
            )}
          </div>

          {/* Type tabs */}
          <div className="flex gap-2 mt-3">
            {searchTypes.map(t => (
              <button key={t.id} onClick={() => setType(t.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${type === t.id ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-accent'}`}
              >
                {t.id === 'ai' && <Sparkles className="h-3.5 w-3.5"/>}
                {t.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs text-muted-foreground font-medium">Tags:</span>
          {dummyTags.slice(0, 5).map(t => (
            <button key={t.id} className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs border border-border hover:bg-accent transition-colors">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: t.color }}/>{t.name}
            </button>
          ))}
        </div>

        {/* Results */}
        <div>
          {query && (
            <p className="text-xs text-muted-foreground mb-3">
              {searching ? 'Searching...' : `${results.length} results for "${query}"`}
            </p>
          )}
          <AnimatePresence mode="popLayout">
            {results.length === 0 && query ? (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
                <FileText className="h-10 w-10 text-muted-foreground/40 mx-auto mb-3"/>
                <p className="font-medium">No results found</p>
                <p className="text-sm text-muted-foreground mt-1">Try a different search term or switch to Semantic search</p>
              </motion.div>
            ) : (
              results.map((note, i) => (
                <motion.div key={note.id} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  <Link to={`/notes/${note.id}`} className="flex gap-4 p-4 rounded-xl hover:bg-accent transition-colors group border-b border-border last:border-0">
                    <span className="text-2xl mt-0.5 shrink-0">{note.emoji || '📝'}</span>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1">{note.title}</p>
                      <p className="text-sm text-muted-foreground line-clamp-2 mt-0.5">
                        {query ? highlight(note.content_text || '', query) : note.content_text}
                      </p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="flex items-center gap-1 text-xs text-muted-foreground"><Clock className="h-3 w-3"/>{formatRelativeTime(note.updated_at)}</span>
                        {note.tags.slice(0, 2).map(t => <Badge key={t.id} variant="secondary" className="text-xs">{t.name}</Badge>)}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </ScrollArea>
  )
}

function highlight(text: string, query: string): string {
  return text.substring(0, 120) + (text.length > 120 ? '...' : '')
}
