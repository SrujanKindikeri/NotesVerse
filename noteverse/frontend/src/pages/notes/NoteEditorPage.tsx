import { motion } from 'framer-motion'
import { ArrowLeft, Star, MoreHorizontal, Share2, Clock, Hash, Sparkles, Save, Tag } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { ScrollArea } from '@/components/ui/scroll-area'
import { dummyNotes } from '@/lib/dummy'
import { formatDate } from '@/utils/format'

export default function NoteEditorPage() {
  const { id } = useParams()
  const note = dummyNotes.find(n => n.id === id) || dummyNotes[0]
  const [isFavorite, setIsFavorite] = useState(note.is_favorite)
  const [saved, setSaved] = useState(true)

  const handleChange = () => { setSaved(false); setTimeout(() => setSaved(true), 1500) }

  return (
    <div className="flex h-full">
      {/* Editor */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Toolbar */}
        <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-card/80 backdrop-blur-sm shrink-0">
          <Link to="/notes">
            <Button variant="ghost" size="icon-sm"><ArrowLeft className="h-4 w-4"/></Button>
          </Link>
          <div className="flex-1"/>
          {/* Auto-save indicator */}
          <motion.span
            key={saved.toString()}
            className="text-xs text-muted-foreground flex items-center gap-1.5"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          >
            {saved ? (<><span className="h-1.5 w-1.5 rounded-full bg-emerald-500"/>Saved</>) : (<><span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse"/>Saving...</>)}
          </motion.span>
          <Button variant="ghost" size="icon-sm" onClick={() => setIsFavorite(v=>!v)}>
            <Star className={`h-4 w-4 ${isFavorite ? 'fill-amber-400 text-amber-400' : ''}`}/>
          </Button>
          <Button variant="ghost" size="icon-sm"><Share2 className="h-4 w-4"/></Button>
          <Button variant="ghost" size="icon-sm"><MoreHorizontal className="h-4 w-4"/></Button>
        </div>

        <ScrollArea className="flex-1">
          <div className="max-w-3xl mx-auto px-6 py-10">
            {/* Cover / emoji */}
            <div className="mb-6">
              <span className="text-5xl cursor-pointer hover:scale-110 transition-transform inline-block" title="Change emoji">
                {note.emoji || '📝'}
              </span>
            </div>

            {/* Title */}
            <div
              contentEditable suppressContentEditableWarning
              className="text-4xl font-bold font-display text-foreground outline-none mb-4 empty:before:content-['Untitled'] empty:before:text-muted-foreground/40"
              onInput={handleChange}
            >
              {note.title}
            </div>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 mb-8 text-xs text-muted-foreground border-b border-border pb-4">
              <span className="flex items-center gap-1.5"><Clock className="h-3 w-3"/>{formatDate(note.updated_at)}</span>
              <span className="flex items-center gap-1.5"><Hash className="h-3 w-3"/>{note.word_count} words · {note.reading_time} min read</span>
              <div className="flex gap-1.5">
                {note.tags.map(t => (
                  <Badge key={t.id} variant="secondary" className="text-xs">
                    <span className="h-1.5 w-1.5 rounded-full mr-1" style={{ background: t.color }}/>
                    {t.name}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Content area */}
            <div
              contentEditable suppressContentEditableWarning
              className="prose-noteverse min-h-[400px] outline-none text-foreground"
              onInput={handleChange}
            >
              <p>{note.content_text}</p>
              <p>Start writing here. This is a fully editable rich text area. In Phase 3, TipTap editor will be wired up with full formatting capabilities.</p>
              <h2>Section heading</h2>
              <p>Your notes support <strong>bold</strong>, <em>italic</em>, <code>inline code</code>, and much more.</p>
              <ul>
                <li>Checklists</li>
                <li>Code blocks with syntax highlighting</li>
                <li>Tables and embeds</li>
                <li>Math equations</li>
              </ul>
            </div>
          </div>
        </ScrollArea>
      </div>

      {/* AI Sidebar */}
      <div className="hidden xl:flex w-72 border-l border-border bg-card flex-col">
        <div className="p-4 border-b border-border">
          <h3 className="font-semibold flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary"/> AI Assistant
          </h3>
        </div>
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-3">
            {[
              { label: 'Summarize', desc: 'Get a concise summary' },
              { label: 'Rewrite', desc: 'Improve the writing' },
              { label: 'Explain', desc: 'Explain concepts' },
              { label: 'Flashcards', desc: 'Generate study cards' },
              { label: 'Generate title', desc: 'Auto-suggest a title' },
              { label: 'Auto-tag', desc: 'Suggest relevant tags' },
            ].map(action => (
              <button key={action.label} className="w-full text-left rounded-xl border border-border p-3 hover:bg-accent hover:border-primary/20 transition-all group">
                <p className="text-sm font-medium group-hover:text-primary transition-colors">{action.label}</p>
                <p className="text-xs text-muted-foreground">{action.desc}</p>
              </button>
            ))}
          </div>
        </ScrollArea>
        <div className="p-4 border-t border-border">
          <div className="flex gap-2">
            <input className="flex-1 rounded-xl border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Ask AI..."/>
            <Button size="icon-sm"><Sparkles className="h-3.5 w-3.5"/></Button>
          </div>
        </div>
      </div>
    </div>
  )
}
