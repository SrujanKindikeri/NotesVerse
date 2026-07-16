import { motion } from 'framer-motion'
import { Plus, Users, FileText, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { dummyWorkspaces } from '@/lib/dummy'

export default function WorkspacePage() {
  return (
    <ScrollArea className="h-full">
      <div className="p-6 max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold font-display">Workspaces</h1>
            <p className="text-sm text-muted-foreground mt-0.5">Organize your notes into collaborative spaces</p>
          </div>
          <Button className="gap-2"><Plus className="h-4 w-4"/>New Workspace</Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {dummyWorkspaces.map((ws, i) => (
            <motion.div
              key={ws.id}
              className="rounded-2xl border border-border bg-card p-6 hover:shadow-soft-md hover:border-primary/20 transition-all cursor-pointer group"
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              whileHover={{ y: -2 }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="h-12 w-12 rounded-xl flex items-center justify-center text-2xl" style={{ background: ws.color + '20' }}>
                  {ws.icon}
                </div>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg hover:bg-accent">
                  <Settings className="h-4 w-4 text-muted-foreground"/>
                </button>
              </div>
              <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">{ws.name}</h3>
              <div className="flex items-center gap-4 text-xs text-muted-foreground mt-3">
                <span className="flex items-center gap-1"><FileText className="h-3.5 w-3.5"/>{ws.notes_count} notes</span>
                {ws.is_personal && <Badge variant="secondary" className="text-xs">Personal</Badge>}
              </div>
            </motion.div>
          ))}

          {/* Create new */}
          <motion.button
            className="rounded-2xl border-2 border-dashed border-border bg-transparent p-6 hover:border-primary/40 hover:bg-accent/30 transition-all flex flex-col items-center justify-center gap-3 min-h-[160px]"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
            whileHover={{ y: -2 }}
          >
            <div className="h-12 w-12 rounded-xl bg-muted flex items-center justify-center">
              <Plus className="h-6 w-6 text-muted-foreground"/>
            </div>
            <p className="text-sm font-medium text-muted-foreground">New Workspace</p>
          </motion.button>
        </div>
      </div>
    </ScrollArea>
  )
}
