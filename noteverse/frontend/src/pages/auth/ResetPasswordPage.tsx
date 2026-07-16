import { motion } from 'framer-motion'
import { Lock, ArrowRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function ResetPasswordPage() {
  const navigate = useNavigate()
  return (
    <motion.div className="space-y-6" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      <div>
        <h1 className="text-2xl font-bold font-display">Set new password</h1>
        <p className="mt-1 text-sm text-muted-foreground">Choose a strong password for your account.</p>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); navigate('/login') }} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-sm font-medium">New Password</label>
          <Input type="password" placeholder="Min. 8 characters" icon={<Lock className="h-4 w-4"/>} required />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium">Confirm Password</label>
          <Input type="password" placeholder="Repeat password" icon={<Lock className="h-4 w-4"/>} required />
        </div>
        <Button type="submit" className="w-full gap-2">Update password <ArrowRight className="h-4 w-4"/></Button>
      </form>
    </motion.div>
  )
}
