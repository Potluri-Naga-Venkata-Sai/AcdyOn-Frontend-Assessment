import { HardDrive, Tag, Archive } from 'lucide-react';

export default function Features() {
  return (
    <section className="py-24 relative z-10 w-full transition-colors duration-300">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <div className="w-10 h-10 bg-accent/10 border border-accent/30 rounded flex items-center justify-center text-accent shadow-[0_0_15px_rgba(34,197,94,0.15)]">
              <HardDrive size={20} />
            </div>
            <h3 className="font-mono text-xl text-ink-primary">Local by Default</h3>
            <p className="text-sm text-ink-muted leading-relaxed font-body">
              Your participant audio never hits an AWS server unless you explicitly click sync. All transcription runs locally on your machine using optimized Whisper models.
            </p>
          </div>
          <div className="space-y-4">
            <div className="w-10 h-10 bg-accent/10 border border-accent/30 rounded flex items-center justify-center text-accent shadow-[0_0_15px_rgba(34,197,94,0.15)]">
              <Tag size={20} />
            </div>
            <h3 className="font-mono text-xl text-ink-primary">Tagging & Taxonomy</h3>
            <p className="text-sm text-ink-muted leading-relaxed font-body">
              Create your own global taxonomy tags. Highlight a quote and apply a tag to instantly route it to your master insights database.
            </p>
          </div>
          <div className="space-y-4">
            <div className="w-10 h-10 bg-accent/10 border border-accent/30 rounded flex items-center justify-center text-accent shadow-[0_0_15px_rgba(34,197,94,0.15)]">
              <Archive size={20} />
            </div>
            <h3 className="font-mono text-xl text-ink-primary">Export Anywhere</h3>
            <p className="text-sm text-ink-muted leading-relaxed font-body">
              Fieldnote is not a walled garden. Export your tagged insight cards as Markdown, CSV, or directly into Notion/Dovetail when you're ready to share.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
