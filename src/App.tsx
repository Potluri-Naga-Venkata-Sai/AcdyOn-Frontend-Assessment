import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';
import Hero from './components/Hero';
import Features from './components/Features';
import About from './components/About';
import Contact from './components/Contact';
import FloatingDock from './components/FloatingDock';

function App() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.remove('light');
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('light');
  };

  return (
    <div className="h-[100dvh] w-full relative bg-canvas selection:bg-accent selection:text-black transition-colors duration-300 flex flex-col overflow-hidden">
      {/* Absolute Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none z-0 transition-opacity duration-300"></div>

      {/* Top Header Region */}
      <header className="relative z-50 w-full shrink-0 h-32 md:h-24 pointer-events-none">
        {/* Nav Pill */}
        <nav className="absolute top-16 md:top-6 left-1/2 -translate-x-1/2 flex items-center gap-4 md:gap-8 bg-surface/80 border border-border px-6 md:px-8 py-2 md:py-2.5 rounded-full shadow-2xl backdrop-blur-lg transition-colors duration-300 pointer-events-auto">
          <a href="#home" className="text-xs md:text-sm font-mono text-ink-muted hover:text-accent transition-colors">Home</a>
          <a href="#about" className="text-xs md:text-sm font-mono text-ink-muted hover:text-accent transition-colors">About</a>
          <a href="#contact" className="text-xs md:text-sm font-mono text-ink-muted hover:text-accent transition-colors">Contact</a>
        </nav>

        {/* Logo and Theme Toggle */}
        <div className="absolute top-4 md:top-6 left-0 right-0 px-4 md:px-6 flex justify-between items-center max-w-7xl mx-auto pointer-events-none">
          <a href="#home" className="flex items-center gap-2 text-ink-primary font-mono font-bold text-lg md:text-xl tracking-tight pointer-events-auto hover:text-accent transition-colors">
            <div className="w-2.5 h-2.5 md:w-3 md:h-3 bg-accent rounded-sm rotate-45 shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
            Fieldnote
          </a>

          <button 
            onClick={toggleTheme}
            className="p-1.5 md:p-2 rounded-full border border-accent/30 text-accent hover:bg-accent/10 transition-colors bg-canvas/80 backdrop-blur-md pointer-events-auto"
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>

      {/* Scrollable Main Content Region */}
      {/* Content will cleanly clip at the top and bottom of this container */}
      <main className="relative z-10 flex-1 overflow-y-auto overflow-x-hidden w-full flex flex-col items-center scroll-smooth">
        <div id="home" className="w-full">
          <Hero />
          <Features />
        </div>
        <About />
        <Contact />
      </main>

      {/* Bottom Dock Region (Fixed height, blocks content from scrolling behind it) */}
      <div className="relative z-50 w-full shrink-0 h-24 flex items-center justify-center">
        <FloatingDock />
      </div>

    </div>
  );
}

export default App;
