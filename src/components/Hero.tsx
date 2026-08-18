import { Mic } from 'lucide-react';
import DemoInterface from './DemoInterface';

export default function Hero() {
  return (
    <div className="flex flex-col items-center justify-center pt-24 pb-16 relative z-10 px-6 max-w-7xl mx-auto w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center w-full">
        
        {/* Left: Value Prop */}
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent bg-accent/5 backdrop-blur-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-accent">Local-first, always</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl text-ink-primary font-bold mb-6 leading-[1.1] tracking-tight">
            Stop re-listening to hour-long interviews just to find <span className="text-accent">one quote.</span>
          </h1>
          
          <p className="text-lg text-ink-muted font-body mb-10 leading-relaxed max-w-md">
            Fieldnote connects your raw field audio directly to your messy notes. Upload locally, highlight the transcript, and we generate searchable insight cards. Keep your research out of the cloud.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="inline-flex justify-center items-center gap-2 bg-accent/10 border border-accent/20 hover:bg-accent/20 text-accent font-mono font-medium py-3 px-8 rounded-md transition-all duration-200">
              <Mic size={18} />
              Start Transcribing
            </a>
            <a href="https://github.com/Potluri-Naga-Venkata-Sai/AcdyOn-Frontend-Assessment" target="_blank" rel="noopener noreferrer" className="group relative overflow-hidden inline-flex justify-center items-center bg-surface border border-border text-ink-primary font-mono font-medium py-3 px-8 rounded-md transition-all duration-300 hover:border-accent/40 hover:shadow-[0_0_20px_rgba(34,197,94,0.15)]">
              <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-150%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(150%)]">
                <div className="relative h-full w-8 bg-white/20 dark:bg-white/10" />
              </div>
              <span className="relative z-10">View Documentation</span>
            </a>
          </div>
          
          <div className="mt-8 flex items-center gap-2 font-mono text-xs text-ink-muted">
            <span>Mac / Windows / Linux</span>
            <span className="text-border">•</span>
            <span>No cloud sync required</span>
          </div>
        </div>

        {/* Right: Signature Product Demo */}
        <div className="relative">
          {/* Subtle green glow behind the demo instead of gray */}
          <div className="absolute -inset-4 bg-gradient-to-br from-accent/20 to-transparent rounded-2xl blur-2xl opacity-30 z-0 pointer-events-none"></div>
          <DemoInterface />
        </div>

      </div>
    </div>
  );
}
