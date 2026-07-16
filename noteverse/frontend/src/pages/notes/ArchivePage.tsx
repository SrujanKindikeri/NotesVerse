import { Archive } from 'lucide-react'
import { NoteCard } from '@/components/common/NoteCard'
import { EmptyState } from '@/components/common/EmptyState'
import { ScrollArea } from '@/components/ui/scroll-area'
import { dummyArchivedNotes } from '@/lib/dummy'

export default function ArchivePage() {
  return (
    <ScrollArea className="h-full">
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold font-display flex items-center gap-2"><Archive className="h-6 w-6"/> Archive</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{dummyArchivedNotes.length} archived notes</p>
        </div>
        {dummyArchivedNotes.length === 0
          ? <EmptyState icon={Archive} title="Nothing archived" description="Archive notes you want to keep but don't need right now." />
          : <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{dummyArchivedNotes.map((n, i) => <NoteCard key={n.id} note={n} index={i}/>)}</div>
        }
      </div>
    </ScrollArea>
  )
}
