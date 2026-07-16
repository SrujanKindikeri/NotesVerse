import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, FileText, Search, Users, Zap, Lock, CheckCircle2, Star, Github } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useTheme } from '@/components/common/ThemeProvider'
import { Sun, Moon } from 'lucide-react'

const features = [
  { icon: FileText, title: 'Rich Note Editor', desc: 'TipTap-powered editor with Markdown, code blocks, tables, math and more.' },
  { icon: Sparkles, title: 'Local AI', desc: 'Summarize, rewrite, explain and chat with your notes using Ollama — 100% private.' },
  { icon: Search, title: 'Semantic Search', desc: 'Find anything instantly with keyword and AI-powered semantic search.' },
  { icon: Users, title: 'Collaboration', desc: 'Real-time editing, comments, and granular workspace permissions.' },
  { icon: Zap, title: 'Flashcards & Quizzes', desc: 'Auto-generate study materials from any note with one click.' },
  { icon: Lock, title: '100% Private', desc: 'All AI runs locally on your machine. Your data never leaves your server.' },
]

const stats = [
  { value: '10k+', label: 'Notes created' },
  { value: '50+', label: 'AI features' },
  { value: '100%', label: 'Private & local' },
  { value: '0ms', label: 'Cloud latency' },
]

export default function LandingPage() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 flex h-16 items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-gradient-brand flex items-center justify-center">
              <span className="font-bold text-white text-sm">N</span>
            </div>
            <span className="font-semibold font-display text-lg">NoteVerse</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
            <a href="#docs" className="hover:text-foreground transition-colors">Docs</a>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link to="/login">
              <Button variant="ghost" size="sm">Sign in</Button>
            </Link>
            <Link to="/register">
              <Button size="sm">Get started free</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-32 bg-gradient-mesh">
        <div className="absolute inset-0 bg-dot-pattern opacity-30" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Badge variant="secondary" className="mb-6 gap-1.5 px-4 py-1.5 text-sm">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Powered by Llama 3 — runs 100% locally
            </Badge>
          </motion.div>

          <motion.h1
            className="mb-6 text-5xl sm:text-6xl lg:text-7xl font-bold font-display tracking-tight text-foreground text-balance leading-tight"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
          >
            Your AI-Powered
            <span className="gradient-text block">Second Brain</span>
          </motion.h1>

          <motion.p
            className="mb-10 text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
          >
            Write, organize, and understand your knowledge with the power of local AI.
            Everything stays private — no cloud, no subscriptions, no limits.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-3"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link to="/register">
              <Button size="xl" className="gap-2 shadow-glow">
                Start for free <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="outline" size="xl">View demo</Button>
            </Link>
          </motion.div>

          {/* App preview */}
          <motion.div
            className="mt-20 relative"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.5 }}
          >
            <div className="rounded-2xl border border-border bg-card shadow-soft-xl overflow-hidden">
              <div className="flex h-8 items-center gap-2 px-4 bg-muted/50 border-b border-border">
                <div className="flex gap-1.5">
                  {['#ff5f57','#ffbd2e','#28ca41'].map((c, i) => (
                    <div key={i} className="h-3 w-3 rounded-full" style={{ background: c }} />
                  ))}
                </div>
                <div className="flex-1 mx-4">
                  <div className="h-4 w-48 mx-auto rounded bg-background/60 flex items-center justify-center">
                    <span className="text-[10px] text-muted-foreground">app.noteverse.app/dashboard</span>
                  </div>
                </div>
              </div>
              <div className="h-[380px] flex">
                {/* Sidebar preview */}
                <div className="w-52 border-r border-border bg-card/50 p-3 flex flex-col gap-1">
                  {['Dashboard','All Notes','AI Studio','Analytics'].map((item, i) => (
                    <div key={i} className={`flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs ${i === 0 ? 'bg-primary/10 text-primary font-medium' : 'text-muted-foreground'}`}>
                      <div className="h-3 w-3 rounded bg-current opacity-60" />
                      {item}
                    </div>
                  ))}
                  <div className="mt-3 pt-3 border-t border-border">
                    <div className="text-[10px] font-medium text-muted-foreground/60 uppercase tracking-wider px-2 mb-1">Workspaces</div>
                    {['🏠 Personal','💼 Work','🔬 Research'].map((ws, i) => (
                      <div key={i} className="flex items-center gap-2 px-2 py-1 rounded-lg text-xs text-muted-foreground cursor-pointer hover:bg-accent">
                        {ws}
                      </div>
                    ))}
                  </div>
                </div>
                {/* Main area preview */}
                <div className="flex-1 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <div className="h-5 w-32 bg-muted rounded mb-1" />
                      <div className="h-3 w-48 bg-muted/60 rounded" />
                    </div>
                    <div className="flex gap-2">
                      <div className="h-8 w-24 bg-primary/20 rounded-xl" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="h-20 rounded-xl bg-muted/40 border border-border" />
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="h-28 rounded-xl bg-muted/30 border border-border" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* Glow */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-brand opacity-10 blur-2xl -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-muted/30 py-12">
        <div className="mx-auto max-w-4xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
                <div className="text-3xl font-bold font-display gradient-text">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Features</Badge>
            <h2 className="text-4xl font-bold font-display mb-4">Everything you need to think better</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              A complete knowledge management platform with AI that works for you, not just alongside you.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, i) => (
              <motion.div
                key={i}
                className="rounded-2xl border border-border bg-card p-6 hover:border-primary/30 hover:shadow-soft-md transition-all duration-200"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }} viewport={{ once: true }}
                whileHover={{ y: -2 }}
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                  <feat.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{feat.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-mesh">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-4xl font-bold font-display mb-4">Start building your second brain today</h2>
          <p className="text-muted-foreground mb-8 text-lg">Free forever. No credit card required. Self-hostable.</p>
          <Link to="/register">
            <Button size="xl" className="gap-2 shadow-glow">
              Get started free <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-10">
        <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-gradient-brand flex items-center justify-center">
              <span className="text-white text-xs font-bold">N</span>
            </div>
            <span>NoteVerse © {new Date().getFullYear()}</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Docs</a>
            <a href="#" className="hover:text-foreground transition-colors flex items-center gap-1.5"><Github className="h-3.5 w-3.5" /> GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
