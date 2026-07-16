import { motion } from 'framer-motion'
import { Star, Clock, Tag, MoreHorizontal } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'
import { formatRelativeTime } from '@/utils/format'

interface NoteCardProps {
  note: {
    id: string; title: string; emoji?: string; content_text?: string
    tags: { id: string; name: string; color?: string }[]
    is_favorite: boolean; reading_time: number; updated_at: string
  }
  index?: number
  onFavorite?: (id: string) => void
}

export function NoteCard({ note, index = 0, onFavorite }: NoteCardProps) {
  return (
    <motion.div
      className="group relative rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-soft-md hover:border-primary/20 transition-all duration-200"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.04 }}
      whileHover={{ y: -2 }}
    >
      <Link to={`/notes/${note.id}`} className="block">
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          {note.emoji && (
            <span className="text-2xl leading-none shrink-0 mt-0.5">{note.emoji}</span>
          )}
          <h3 className="font-semibold text-foreground line-clamp-2 leading-snug flex-1 group-hover:text-primary transition-colors">
            {note.title}
          </h3>
        </div>

        {/* Excerpt */}
        {note.content_text && (
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4 leading-relaxed">
            {note.content_text}
          </p>
        )}

        {/* Tags */}
        {note.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {note.tags.slice(0, 3).map(tag => (
              <Badge key={tag.id} variant="secondary" className="text-xs px-2 py-0.5">
                <span className="w-1.5 h-1.5 rounded-full mr-1" style={{ backgroundColor: tag.color || '#5c7cfa' }} />
                {tag.name}
              </Badge>
            ))}
            {note.tags.length > 3 && (
              <Badge variant="outline" className="text-xs">+{note.tags.length - 3}</Badge>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {note.reading_time} min read
            </span>
            <span>{formatRelativeTime(note.updated_at)}</span>
          </div>
        </div>
      </Link>

      {/* Actions overlay */}
      <div className="absolute top-3 right-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="ghost" size="icon-sm"
          onClick={(e) => { e.preventDefault(); onFavorite?.(note.id) }}
          className={cn(note.is_favorite && 'text-amber-500')}
        >
          <Star className={cn('h-3.5 w-3.5', note.is_favorite && 'fill-current')} />
        </Button>
        <Button variant="ghost" size="icon-sm">
          <MoreHorizontal className="h-3.5 w-3.5" />
        </Button>
      </div>
    </motion.div>
  )
}
