'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) router.push('/login')
      else setUser(user)
    }
    checkUser()
  }, [router])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  if (!user) return <div className="min-h-screen bg-black flex items-center justify-center text-red-600 font-mono animate-pulse">AUTHORIZING...</div>

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Sidebar Accent */}
      <div className="w-1 md:w-2 bg-gradient-to-b from-red-600 to-transparent"></div>

      <div className="flex-1 flex flex-col">
        <header className="p-6 border-b border-white/5 flex justify-between items-center bg-[#000033]/20 backdrop-blur-md">
          <h1 className="text-xl font-mono tracking-tighter font-bold">SYSTEM_<span className="text-red-600">DASHBOARD</span></h1>
          <button onClick={handleLogout} className="px-4 py-2 border border-red-900/50 rounded-lg text-xs text-red-500 hover:bg-red-600 hover:text-white transition-all font-bold">
            TERMINATE SESSION
          </button>
        </header>

        <main className="p-8 md:p-12 max-w-6xl mx-auto w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* User Card */}
            <div className="md:col-span-2 bg-gradient-to-br from-red-900/20 to-[#000033]/20 border border-white/10 p-10 rounded-[2rem]">
              <h2 className="text-4xl font-black mb-2 uppercase">Welcome Back</h2>
              <p className="text-gray-400 mb-8 font-mono">Authentication Token Verified.</p>
              <div className="bg-black/50 p-6 rounded-2xl border border-white/5 inline-block">
                <p className="text-[10px] text-red-500 font-bold uppercase tracking-[0.3em] mb-2">Active Node</p>
                <p className="text-2xl font-light text-gray-200">{user.email}</p>
              </div>
            </div>

            {/* Status Card */}
            <div className="bg-white/5 border border-white/10 p-10 rounded-[2rem] flex flex-col justify-center items-center text-center">
              <div className="h-4 w-4 bg-green-500 rounded-full animate-ping mb-4"></div>
              <p className="text-gray-500 text-xs uppercase font-bold tracking-widest">System Status</p>
              <p className="text-2xl font-mono text-green-500 mt-2">ENCRYPTED</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}