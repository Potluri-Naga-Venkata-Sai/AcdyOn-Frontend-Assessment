import { Code, Server, Shield } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 relative w-full z-10 transition-colors duration-300">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/20 bg-accent/5 mb-6">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">About Fieldnote</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-ink-primary mb-6">
            Built for privacy, designed for speed.
          </h2>
          <p className="text-lg text-ink-muted max-w-2xl leading-relaxed">
            Fieldnote was created out of a frustration with modern research tools that force you into cloud subscriptions and proprietary walled gardens. We believe your participant data belongs to you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="group p-6 bg-surface border border-border rounded-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(34,197,94,0.12)] hover:border-accent/40 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl -mr-16 -mt-16 transition-all duration-500 group-hover:bg-accent/10"></div>
            <Shield className="text-accent mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 relative z-10" size={24} />
            <h3 className="text-lg font-bold text-ink-primary mb-2 relative z-10">Zero Data Collection</h3>
            <p className="text-sm text-ink-muted relative z-10">Everything runs locally via WebAssembly and optimized offline models. No tracking, no telemetery.</p>
          </div>
          <div className="group p-6 bg-surface border border-border rounded-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(34,197,94,0.12)] hover:border-accent/40 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl -mr-16 -mt-16 transition-all duration-500 group-hover:bg-accent/10"></div>
            <Server className="text-accent mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 relative z-10" size={24} />
            <h3 className="text-lg font-bold text-ink-primary mb-2 relative z-10">Open Ecosystem</h3>
            <p className="text-sm text-ink-muted relative z-10">Export to Markdown, CSV, or pure JSON. Your insights aren't trapped in our database format.</p>
          </div>
          <div className="group p-6 bg-surface border border-border rounded-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(34,197,94,0.12)] hover:border-accent/40 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl -mr-16 -mt-16 transition-all duration-500 group-hover:bg-accent/10"></div>
            <Code className="text-accent mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 relative z-10" size={24} />
            <h3 className="text-lg font-bold text-ink-primary mb-2 relative z-10">Developer Friendly</h3>
            <p className="text-sm text-ink-muted relative z-10">Extensible via our local API. Write custom plugins to route your tagged quotes to any custom destination.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
