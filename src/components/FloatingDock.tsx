import { Terminal, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function FloatingDock() {
  const [email, setEmail] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert(`Account requested for: ${email}`);
      setEmail('');
    }
  };

  return (
    <div className="relative w-full max-w-lg px-4">
      <form 
        onSubmit={handleSubmit}
        className="flex items-center gap-2 p-2 bg-transparent backdrop-blur-md border border-border rounded-full shadow-2xl transition-colors duration-300 w-full relative overflow-hidden group hover:bg-surface/30"
      >
        <div className="flex items-center justify-center pl-4 text-ink-muted z-10 relative bg-transparent rounded-l-full">
          <Terminal size={18} />
        </div>
        
        <div className="flex-1 relative h-10 overflow-hidden flex items-center">
          {/* Scrolling Placeholder */}
          {(!email && !isFocused) && (
            <div className="absolute inset-0 flex items-center overflow-hidden pointer-events-none whitespace-nowrap mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)">
              <span className="text-sm font-mono text-ink-muted/70 animate-marquee inline-block whitespace-nowrap">
                Enter your mail to register • Enter your mail to register • Enter your mail to register • 
              </span>
            </div>
          )}

          {/* Actual Input */}
          <input 
            type="email" 
            placeholder={isFocused ? "Enter your email..." : ""} 
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className="w-full bg-transparent border-none outline-none text-sm text-ink-primary placeholder:text-ink-muted/50 px-2 font-mono relative z-10"
          />
        </div>
        
        <button 
          type="submit"
          className="flex items-center justify-center gap-2 px-4 md:px-6 py-2 md:py-2.5 bg-accent hover:bg-accent-hover text-black rounded-full text-sm font-bold transition-colors whitespace-nowrap relative z-10"
        >
          <span className="hidden sm:inline">Request Account</span>
          <ArrowRight size={16} />
        </button>
      </form>
    </div>
  );
}
