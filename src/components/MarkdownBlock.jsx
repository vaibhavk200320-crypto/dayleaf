import React from 'react'

export default function MarkdownBlock({ text }) {
  if (!text) return null;
  const lines = text.split('\n')
  return (
    <div className="space-y-4 text-ink pb-8">
      {lines.map((line, i) => {
        // Headers
        if (line.startsWith('## ')) return <h2 key={i} className="text-2xl font-serif italic mt-10 mb-5 border-b border-accent pb-2" style={{ color: 'var(--color-ink)' }}>{line.replace('## ', '')}</h2>
        if (line.startsWith('# ')) return <h1 key={i} className="text-4xl font-serif italic mb-8" style={{ color: 'var(--color-ink)' }}>{line.replace('# ', '')}</h1>
        
        // Horizontal Rule
        if (line.trim() === '---') return <hr key={i} className="my-8 border-accent opacity-30" />

        // Lists
        if (line.startsWith('- ') || line.startsWith('* ')) {
          const content = line.replace(/^(- |\* )/, '')
          const parts = content.split(/(\*\*.*?\*\*)/g)
          return (
             <li key={i} className="ml-5 list-disc mb-3 leading-relaxed" style={{ color: 'var(--color-secondary)' }}>
                {parts.map((part, j) => part.startsWith('**') && part.endsWith('**') ? <strong key={j} className="font-semibold" style={{ color: 'var(--color-ink)' }}>{part.slice(2, -2)}</strong> : part)}
             </li>
          )
        }

        // Table (Basic heuristic for the privacy policy table)
        if (line.startsWith('|')) {
           const cells = line.split('|').map(c => c.trim()).filter(Boolean);
           if (line.includes('---')) return null; // skip separator row
           return (
             <div key={i} className="flex border-b border-accent/20 py-3 gap-4">
               {cells.map((cell, j) => (
                 <span key={j} className={`text-sm ${j === 0 ? 'font-bold w-32 shrink-0' : 'flex-1'}`} style={{ color: j === 0 ? 'var(--color-ink)' : 'var(--color-secondary)' }}>
                   {cell.replaceAll('**', '')}
                 </span>
               ))}
             </div>
           )
        }

        if (line.trim() === '') return null
        
        // Paragraphs
        const parts = line.split(/(\*\*.*?\*\*|\[.*?\]\(.*?\))/g);
        return (
          <p key={i} className="leading-relaxed text-base" style={{ color: 'var(--color-secondary)' }}>
             {parts.map((part, j) => {
               if (part.startsWith('**') && part.endsWith('**')) {
                 return <strong key={j} className="font-semibold" style={{ color: 'var(--color-ink)' }}>{part.slice(2, -2)}</strong>
               }
               if (part.startsWith('[') && part.includes('](')) {
                 const label = part.match(/\[(.*?)\]/)[1];
                 const url = part.match(/\((.*?)\)/)[1];
                 return <a key={j} href={url} target="_blank" rel="noopener noreferrer" className="underline opacity-80 hover:opacity-100 transition-opacity" style={{ color: 'var(--color-ink)' }}>{label}</a>
               }
               return part;
             })}
          </p>
        )
      })}
    </div>
  )
}
