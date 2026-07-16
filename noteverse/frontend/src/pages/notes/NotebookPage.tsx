import { motion } from 'framer-motion'
import { Plus, BookOpen, FileText, FolderOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { dummyNotebooks } from '@/lib/dummy'

export default function NotebookPage() {
  return (
    <ScrollArea className="h-full">
      <div className="p-6 max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold font-display">Notebooks</h1>
          <Button className="gap-2"><Plus className="h-4 w-4"/>New Notebook</Button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {dummyNotebooks.map((nb, i) => (
            <motion.div
              key={nb.id}
              className="rounded-2xl border border-border bg-card p-5 hover:shadow-soft-md hover:border-primary/20 transition-all cursor-pointer group"
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              whileHover={{ y: -2 }}
            >
              <div className="h-10 w-10 rounded-xl flex items-center justify-center text-xl mb-4" style={{ background: nb.color + '20' }}>
                {nb.icon}
              </div>
              <h3 className="font-semibold mb-3 group-hover:text-primary transition-colors">{nb.name}</h3>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><FileText className="h-3.5 w-3.5"/>{nb.notes_count} notes</span>
                <span className="flex items-center gap-1"><FolderOpen className="h-3.5 w-3.5"/>{nb.folders_count} folders</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </ScrollArea>
  )
}
