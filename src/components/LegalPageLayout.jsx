import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function LegalPageLayout({ children, title }) {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen w-full relative select-text selection:bg-accent selection:text-ink">
      <div className="paper-grain" />
      
      <div className="max-w-2xl mx-auto px-6 py-12 sm:py-20 animate-fade-in">
        {/* Navigation */}
        <button 
          onClick={() => navigate(-1)}
          className="group flex items-center gap-2 mb-12 text-sm font-medium opacity-50 hover:opacity-100 transition-all cursor-pointer"
          style={{ color: 'var(--color-ink)' }}
        >
          <span className="text-lg group-hover:-translate-x-1 transition-transform">←</span>
          <span>Back</span>
        </button>

        <header className="mb-12 border-b border-accent pb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">🍃</span>
            <span className="text-sm tracking-[0.2em] uppercase font-bold opacity-40">Dayleaf Legal</span>
          </div>
          <h1 className="text-5xl font-serif italic mb-4" style={{ color: 'var(--color-ink)' }}>{title}</h1>
        </header>

        <main className="relative z-10">
          {children}
        </main>

        <footer className="mt-20 pt-10 border-t border-accent text-center">
            <p className="text-xs tracking-widest uppercase opacity-40" style={{ color: 'var(--color-ink)' }}>
                Plan your day. Let it go. Start fresh tomorrow.
            </p>
            <div className="mt-4 text-[10px] opacity-30 italic">
                © {new Date().getFullYear()} Dayleaf
            </div>
        </footer>
      </div>
    </div>
  )
}
