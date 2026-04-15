import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#000033] relative overflow-hidden">
      {/* Background visual elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#000033] via-black to-[#4d0000] z-0" />
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] animate-pulse" />
      
      <main className="relative z-10 w-full max-w-5xl px-6">
        <div className="bg-white/5 border border-white/10 backdrop-blur-2xl p-12 md:p-20 rounded-[40px] text-center shadow-2xl">
          <h1 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tighter uppercase italic">
            ML <span className="text-red-600 drop-shadow-[0_0_15px_rgba(220,38,38,0.5)]">HUB</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
           Unlock ML Magic: Secure Access, Instant Insights
          </p>
          <Link href="/login" 
            className="inline-block bg-red-600 hover:bg-red-500 text-white px-12 py-5 rounded-2xl font-bold text-lg transition-all transform hover:scale-105 hover:shadow-[0_0_40px_rgba(220,38,38,0.4)]">
            Initialize System →
          </Link>
        </div>
      </main>
      
      <div className="absolute bottom-8 text-white/20 text-xs font-mono tracking-widest uppercase">
        Architecture: Next.js + Supabase + Vercel
      </div>
    </div>
  );
}