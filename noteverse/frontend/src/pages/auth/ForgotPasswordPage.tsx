import { motion } from 'framer-motion'
import { Mail, ArrowLeft, Send } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false)
  return (
    <motion.div className="space-y-6" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      <div>
        <h1 className="text-2xl font-bold font-display">Forgot your password?</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Enter your email and we'll send you a reset link.
        </p>
      </div>
      {!sent ? (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Email</label>
            <Input type="email" placeholder="you@example.com" icon={<Mail className="h-4 w-4"/>} required />
          </div>
          <Button type="submit" className="w-full gap-2"><Send className="h-4 w-4"/> Send reset link</Button>
        </form>
      ) : (
        <motion.div className="rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 p-6 text-center" initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <div className="text-3xl mb-3">📬</div>
          <h3 className="font-semibold text-foreground mb-1">Check your email</h3>
          <p className="text-sm text-muted-foreground">We sent a password reset link. Check your inbox and spam folder.</p>
        </motion.div>
      )}
      <Link to="/login" className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft className="h-3.5 w-3.5"/> Back to sign in
      </Link>
    </motion.div>
  )
}
