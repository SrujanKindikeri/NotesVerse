import { Star, FileText } from 'lucide-react'
import { NoteCard } from '@/components/common/NoteCard'
import { EmptyState } from '@/components/common/EmptyState'
import { ScrollArea } from '@/components/ui/scroll-area'
import { dummyFavoriteNotes } from '@/lib/dummy'

export default function FavoritesPage() {
  return (
    <ScrollArea className="h-full">
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold font-display flex items-center gap-2">
            <Star className="h-6 w-6 fill-amber-400 text-amber-400"/> Favorites
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">{dummyFavoriteNotes.length} starred notes</p>
        </div>
        {dummyFavoriteNotes.length === 0
          ? <EmptyState icon={Star} title="No favorites yet" description="Star notes to find them here quickly." />
          : <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{dummyFavoriteNotes.map((n, i) => <NoteCard key={n.id} note={n} index={i}/>)}</div>
        }
      </div>
    </ScrollArea>
  )
}
