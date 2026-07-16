import { motion } from 'framer-motion'
import { FileText, Sparkles, Star, TrendingUp, Flame, Database, Plus, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'
import { StatCard } from '@/components/common/StatCard'
import { NoteCard } from '@/components/common/NoteCard'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  dummyUser, dummyRecentNotes, dummyFavoriteNotes,
  dummyWeeklyActivity, dummyAIConversations, dummyTopTags,
} from '@/lib/dummy'
import { formatBytes, formatRelativeTime } from '@/utils/format'

const greeting = () => {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

export default function DashboardPage() {
  const storagePercent = Math.round((dummyUser.profile.storage_used / dummyUser.profile.storage_limit) * 100)

  return (
    <ScrollArea className="h-full">
      <div className="p-6 max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          className="flex items-start justify-between"
          initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1 className="text-2xl font-bold font-display text-foreground">
              {greeting()}, {dummyUser.full_name.split(' ')[0]} 👋
            </h1>
            <p className="text-muted-foreground mt-0.5 text-sm">
              You're on a <span className="text-amber-500 font-semibold">{dummyUser.profile.study_streak}-day</span> streak. Keep it up!
            </p>
          </div>
          <Link to="/notes/new">
            <Button className="gap-2 shadow-soft"><Plus className="h-4 w-4"/> New Note</Button>
          </Link>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Notes" value={dummyUser.profile.notes_count} icon={FileText}
            color="bg-primary/10 text-primary" trend={{ value: 12, label: 'this week' }} index={0} />
          <StatCard title="AI Requests" value={dummyUser.profile.ai_requests} icon={Sparkles}
            color="bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400" trend={{ value: 8, label: 'vs last week' }} index={1} />
          <StatCard title="Study Streak" value={`${dummyUser.profile.study_streak} days`} icon={Flame}
            color="bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" index={2} />
          <StatCard title="Favorites" value={dummyFavoriteNotes.length} icon={Star}
            color="bg-rose-100 text-rose-500 dark:bg-rose-900/30 dark:text-rose-400" index={3} />
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left: Recent notes */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold">Recent Notes</h2>
              <Link to="/notes" className="text-sm text-primary hover:underline flex items-center gap-1">
                View all <ArrowRight className="h-3.5 w-3.5"/>
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {dummyRecentNotes.map((note, i) => (
                <NoteCard key={note.id} note={note} index={i} />
              ))}
            </div>
          </div>

          {/* Right: Side widgets */}
          <div className="space-y-5">
            {/* Weekly chart */}
            <motion.div
              className="rounded-2xl border border-border bg-card p-5 shadow-soft"
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold">Weekly Activity</h3>
                <Badge variant="secondary" className="text-xs"><TrendingUp className="h-3 w-3 mr-1"/>This week</Badge>
              </div>
              <ResponsiveContainer width="100%" height={110}>
                <AreaChart data={dummyWeeklyActivity} margin={{ top: 0, right: 0, left: -30, bottom: 0 }}>
                  <defs>
                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(226,100%,67%)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(226,100%,67%)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8, fontSize: 12 }} />
                  <Area type="monotone" dataKey="notes" stroke="hsl(226,100%,67%)" strokeWidth={2} fill="url(#areaGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Storage */}
            <motion.div
              className="rounded-2xl border border-border bg-card p-5 shadow-soft"
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="h-9 w-9 rounded-xl bg-muted flex items-center justify-center">
                  <Database className="h-4 w-4 text-muted-foreground"/>
                </div>
                <div>
                  <p className="text-sm font-medium">Storage</p>
                  <p className="text-xs text-muted-foreground">{formatBytes(dummyUser.profile.storage_used)} / {formatBytes(dummyUser.profile.storage_limit)}</p>
                </div>
              </div>
              <Progress value={storagePercent} className="h-1.5 mb-1"/>
              <p className="text-xs text-muted-foreground">{storagePercent}% used</p>
            </motion.div>

            {/* Top tags */}
            <motion.div
              className="rounded-2xl border border-border bg-card p-5 shadow-soft"
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            >
              <h3 className="text-sm font-semibold mb-3">Top Tags</h3>
              <div className="space-y-2.5">
                {dummyTopTags.slice(0, 4).map((tag, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full shrink-0" style={{ background: tag.color }}/>
                    <span className="text-sm text-foreground flex-1">#{tag.name}</span>
                    <div className="flex items-center gap-2 min-w-[80px]">
                      <div className="h-1.5 flex-1 rounded-full bg-muted overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${(tag.count / 24) * 100}%`, background: tag.color }}/>
                      </div>
                      <span className="text-xs text-muted-foreground w-5 text-right">{tag.count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Recent AI */}
            <motion.div
              className="rounded-2xl border border-border bg-card p-5 shadow-soft"
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold">AI Conversations</h3>
                <Link to="/ai" className="text-xs text-primary hover:underline">View all</Link>
              </div>
              <div className="space-y-2">
                {dummyAIConversations.map(c => (
                  <Link key={c.id} to="/ai" className="flex items-center gap-3 p-2 rounded-xl hover:bg-accent transition-colors group">
                    <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Sparkles className="h-3.5 w-3.5 text-primary"/>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm truncate group-hover:text-primary transition-colors">{c.title}</p>
                      <p className="text-xs text-muted-foreground">{formatRelativeTime(c.updated_at)}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Favorites */}
        {dummyFavoriteNotes.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold flex items-center gap-2">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400"/> Favorites
              </h2>
              <Link to="/favorites" className="text-sm text-primary hover:underline flex items-center gap-1">
                View all <ArrowRight className="h-3.5 w-3.5"/>
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {dummyFavoriteNotes.map((note, i) => <NoteCard key={note.id} note={note} index={i} />)}
            </div>
          </div>
        )}
      </div>
    </ScrollArea>
  )
}
