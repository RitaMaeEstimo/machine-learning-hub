'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleAuth = async (type: 'LOGIN' | 'SIGNUP') => {
    setLoading(true)
    const { error } = type === 'LOGIN' 
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password })

    if (error) {
      alert(error.message)
    } else {
      if (type === 'SIGNUP') alert('Success! You can now log in.')
      else router.push('/dashboard')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#000033] bg-gradient-to-tr from-black via-[#000033] to-[#330000] flex items-center justify-center p-6">
      <div className="w-full max-w-[400px] space-y-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-white tracking-tight">ML HUB</h2>
          <p className="text-gray-500 mt-2 italic font-mono uppercase text-xs tracking-widest">Security Protocol Alpha</p>
        </div>

        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-md shadow-2xl">
          <div className="space-y-5">
            <input type="email" placeholder="Email Address" onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all outline-none" />
            
            <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all outline-none" />
            
            <button onClick={() => handleAuth('LOGIN')} disabled={loading}
              className="w-full bg-red-700 hover:bg-red-600 text-white font-bold py-4 rounded-xl shadow-lg transition-all active:scale-95 disabled:opacity-50">
              {loading ? 'Processing...' : 'Login to Hub'}
            </button>
            
            <button onClick={() => handleAuth('SIGNUP')} disabled={loading}
              className="w-full bg-transparent hover:bg-white/5 text-white border border-white/10 font-bold py-4 rounded-xl transition-all">
              Create New Identity
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}