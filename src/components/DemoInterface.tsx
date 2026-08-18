import { useState } from 'react';
import { Play, Pause, FastForward, Rewind, Tag } from 'lucide-react';

export default function DemoInterface() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="relative w-full max-w-lg mx-auto md:max-w-none z-10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Main Interface Window */}
      <div className="relative z-10 bg-surface rounded-xl shadow-2xl border border-border overflow-hidden flex flex-col h-[500px] transition-transform duration-500 hover:-translate-y-1">
        
        {/* Hacker Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-canvas/80 border-b border-border transition-colors duration-300">
          <div className="flex items-center gap-3">
            <div className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${isHovered ? 'bg-accent animate-pulse' : 'bg-border'}`}></div>
            <span className="font-mono text-xs text-ink-muted tracking-wider">~/fieldnote/User_Interview_04.wav</span>
          </div>
          <div className="font-mono text-xs text-accent transition-colors duration-300">
            {isHovered ? '00:14:23' : '00:00:00'} <span className="text-ink-muted">/ 00:45:10</span>
          </div>
        </div>

        {/* Audio Waveform Area */}
        <div className="px-6 py-8 border-b border-border bg-canvas relative overflow-hidden flex items-center justify-center h-32 transition-colors duration-300">
          {/* Simulated Waveform SVG */}
          <div className="w-full flex items-center justify-between gap-1 opacity-80">
            {Array.from({ length: 40 }).map((_, i) => (
              <div 
                key={i} 
                className={`w-1.5 rounded-sm transition-all duration-300 ${isHovered && i < 15 ? 'bg-accent shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-border'}`}
                style={{ height: `${Math.max(10, Math.sin(i * 0.5) * 40 + 20)}px` }}
              ></div>
            ))}
          </div>
          
          {/* Playhead */}
          <div className={`absolute top-0 bottom-0 w-[1px] bg-accent transition-all duration-[4s] ease-linear z-10 left-0 shadow-[0_0_10px_rgba(34,197,94,1)] ${isHovered ? 'translate-x-[150px]' : 'translate-x-4'}`}>
            <div className="absolute top-0 -left-1 w-2.5 h-2.5 rounded-full bg-accent"></div>
          </div>
        </div>

        {/* Transcript Area */}
        <div className="flex-1 p-6 overflow-y-auto bg-canvas relative transition-colors duration-300">
          <p className="text-ink-primary font-body leading-relaxed text-sm transition-colors duration-300">
            <span className="font-mono text-xs text-accent/80 mr-3 select-none">[14:10]</span>
            So when I'm out in the field, the biggest problem is tracking back. I record everything on my phone, but 
            <span className={`transition-all duration-500 ${isHovered ? 'bg-accent/20 text-accent border-b border-accent px-1 rounded-sm' : ''}`}>
              {" I end up never listening to the recordings because finding the exact quote takes longer than just writing from memory."}
            </span>
            {" It feels like I'm hoarding data I can't use."}
          </p>
          <p className="text-ink-primary font-body leading-relaxed text-sm mt-4 transition-colors duration-300">
            <span className="font-mono text-xs text-accent/80 mr-3 select-none">[14:25]</span>
            Exactly. I need something that links my messy notebook directly to the timestamp.
          </p>

          {/* Floating Insight Card (Signature Interaction) */}
          <div className={`absolute right-4 top-14 w-64 bg-surface shadow-2xl border border-border rounded-lg p-4 transition-all duration-500 transform ${isHovered ? 'translate-x-0 opacity-100 scale-100' : 'translate-x-10 opacity-0 scale-95 pointer-events-none'}`}>
            <div className="flex items-center gap-2 mb-3 border-b border-border pb-2 transition-colors duration-300">
              <Tag size={12} className="text-accent" />
              <span className="font-mono text-xs text-accent tracking-wider">TAG: PAIN_POINT</span>
            </div>
            <p className="font-mono text-sm text-ink-primary mb-4 leading-relaxed transition-colors duration-300">
              "finding the exact quote takes longer than just writing from memory"
            </p>
            <div className="flex justify-between items-center text-xs text-ink-muted font-mono transition-colors duration-300">
              <span>SRC: User_04</span>
              <span className="bg-accent/10 text-accent border border-accent/20 px-2 py-0.5 rounded">14:14</span>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="px-6 py-4 bg-canvas/80 border-t border-border flex justify-center gap-6 text-ink-muted transition-colors duration-300">
          <button className="hover:text-accent transition-colors"><Rewind size={20} /></button>
          <button className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isHovered ? 'bg-accent/20 text-accent border border-accent/40' : 'bg-canvas border border-border hover:bg-border'}`}>
            {isHovered ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-1" />}
          </button>
          <button className="hover:text-accent transition-colors"><FastForward size={20} /></button>
        </div>

      </div>
    </div>
  );
}
