import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import themes from "./themes";

// Get only premium themes for the marketing cycle
const premiumThemes = Object.values(themes).filter(t => t.isPremium);

export default function Landing() {
  const navigate = useNavigate();
  const [themeIndex, setThemeIndex] = useState(0);

  useEffect(() => {
    if (premiumThemes.length === 0) return;
    
    // Cycle every 10 seconds
    const interval = setInterval(() => {
      setThemeIndex((prev) => (prev + 1) % premiumThemes.length);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const currentTheme = premiumThemes[themeIndex] || themes.classic;

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center px-6 animate-fade-in select-none relative"
      style={{ 
        backgroundColor: currentTheme.colors.paper, 
        color: currentTheme.colors.ink,
        transition: "background-color 3s ease, color 3s ease"
      }}
    >
      {/* Logo */}
      <img src="/logo.png" className="w-16 mb-4 drop-shadow-md rounded-2xl" alt="Dayleaf Logo" />
      
      <h1 className="text-4xl italic mb-4" style={{ color: currentTheme.colors.ink }}>Dayleaf</h1>

      {/* Hero */}
      <h2 className="text-2xl text-center max-w-md leading-relaxed mb-6 font-serif">
        Plan your day. Let it go. Start fresh tomorrow.
      </h2>

      {/* Subtext */}
      <p className="text-center max-w-md mb-8 italic" style={{ color: currentTheme.colors.secondary }}>
        A minimalist daily planner that resets every 24 hours.
      </p>

      {/* CTA */}
      <button
        onClick={() => navigate("/app")}
        className="px-8 py-4 rounded-full font-serif italic text-lg transition-transform transform hover:scale-105 active:scale-95 shadow-lg"
        style={{ 
          backgroundColor: currentTheme.colors.ink, 
          color: currentTheme.colors.paper,
          boxShadow: `0 10px 15px -3px ${currentTheme.colors.ink}33`,
          transition: "background-color 3s ease, color 3s ease, transform 0.2s ease"
        }}
      >
        Start your day
      </button>

      {/* Privacy */}
      <p className="mt-8 text-sm flex items-center justify-center gap-2" style={{ color: currentTheme.colors.secondary }}>
        <span className="opacity-80">🔒</span> Your data stays on your device
      </p>

      {/* Subtle Premium Marketing Nudge */}
      <div 
        className="absolute bottom-6 text-xs italic font-serif flex items-center gap-2" 
        style={{ color: currentTheme.colors.secondary, opacity: 0.6 }}
      >
        <span>Showcasing Premium Theme:</span>
        <span className="font-bold">{currentTheme.label} {currentTheme.emoji}</span>
      </div>
    </div>
  );
}
