import { Trash2, RotateCcw, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { EmptyState } from '@/components/common/EmptyState'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { dummyTrashedNotes } from '@/lib/dummy'
import { formatRelativeTime } from '@/utils/format'

export default function TrashPage() {
  return (
    <ScrollArea className="h-full">
      <div className="p-6 max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold font-display flex items-center gap-2"><Trash2 className="h-6 w-6"/> Trash</h1>
            <p className="text-sm text-muted-foreground mt-0.5">Notes are permanently deleted after 30 days</p>
          </div>
          {dummyTrashedNotes.length > 0 && (
            <Button variant="destructive" size="sm" className="gap-2"><Trash2 className="h-3.5 w-3.5"/>Empty Trash</Button>
          )}
        </div>
        {dummyTrashedNotes.length === 0
          ? <EmptyState icon={Trash2} title="Trash is empty" description="Deleted notes will appear here." />
          : (
            <div className="space-y-3">
              {dummyTrashedNotes.map((note, i) => (
                <motion.div key={note.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-4 rounded-xl border border-border bg-card px-4 py-3 opacity-70 hover:opacity-100 transition-opacity"
                >
                  <span className="text-xl shrink-0">{note.emoji || '📝'}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground line-clamp-1">{note.title}</p>
                    <p className="text-xs text-muted-foreground">Deleted {formatRelativeTime(note.updated_at)}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button variant="ghost" size="icon-sm" title="Restore"><RotateCcw className="h-3.5 w-3.5"/></Button>
                    <Button variant="ghost" size="icon-sm" className="text-destructive hover:text-destructive" title="Delete permanently"><X className="h-3.5 w-3.5"/></Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )
        }
      </div>
    </ScrollArea>
  )
}
