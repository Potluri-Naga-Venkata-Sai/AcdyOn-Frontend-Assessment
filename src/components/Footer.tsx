import { useState, useEffect } from 'react';

export default function Footer() {
  const [konamiIdx, setKonamiIdx] = useState(0);
  const [isKonamiActive, setIsKonamiActive] = useState(false);

  // Konami code: up up down down left right left right B A
  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === konamiCode[konamiIdx]) {
        if (konamiIdx === konamiCode.length - 1) {
          setIsKonamiActive(true);
          setKonamiIdx(0);
        } else {
          setKonamiIdx(konamiIdx + 1);
        }
      } else {
        setKonamiIdx(0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [konamiIdx]);

  return (
    <footer className="py-12 bg-canvas">
      <div className="container mx-auto px-6 max-w-7xl flex flex-col items-center gap-6">
        <div className="flex items-center gap-2 text-ink-primary font-display font-bold">
          <div className="w-3 h-3 bg-record-red rounded-sm rotate-45"></div>
          Fieldnote
        </div>
        <p className="text-sm text-ink-muted font-mono">
          Designed for the Acdyon Challenge.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-ink-muted hover:text-ink-primary transition-colors font-mono text-sm">GitHub</a>
        </div>

        {/* Hidden Easter Egg UI */}
        {isKonamiActive && (
          <div className="mt-8 p-4 bg-ink-primary text-green-400 font-mono text-sm rounded shadow-hardware">
            <p>{">"} ADMIN_OVERRIDE: ENGAGED</p>
            <p>{">"} ANALYZING_AUDIO_PATTERNS... DONE</p>
            <p>{">"} LOCAL_TRANSCRIPTION_OVERRIDE = SUCCESS</p>
          </div>
        )}
      </div>
    </footer>
  );
}
