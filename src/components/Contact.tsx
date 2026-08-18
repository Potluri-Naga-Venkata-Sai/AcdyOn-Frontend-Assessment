import { Mail, Phone, Globe, GraduationCap } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative w-full z-10 pb-40 transition-colors duration-300">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <div className="inline-flex items-center justify-center gap-2 px-3 py-1 rounded-full border border-accent/20 bg-accent/5 mb-6">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">Contact</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-ink-primary mb-12">
          Get in Touch
        </h2>

        {/* Email Signature Card */}
        <div className="max-w-2xl mx-auto bg-surface backdrop-blur-md border border-border rounded-2xl p-6 md:p-8 text-left flex flex-col md:flex-row gap-8 items-center md:items-start shadow-2xl transition-all hover:border-accent/30 hover:shadow-[0_0_30px_rgba(34,197,94,0.1)]">
          <div className="w-32 h-32 md:w-40 md:h-40 shrink-0">
            <img 
              src="https://github.com/Potluri-Naga-Venkata-Sai.png" 
              alt="Naga Venkata Sai Potluri" 
              className="w-full h-full object-cover rounded-xl border-2 border-accent"
            />
          </div>
          
          <div className="flex-1 w-full">
            <h3 className="text-2xl font-bold text-ink-primary">Naga Venkata Sai Potluri</h3>
            <p className="text-accent font-mono text-sm mt-1 mb-4">Software & AI/ML Engineer</p>
            <p className="text-ink-muted text-sm mb-6 leading-relaxed">
              Building intelligent software that solves real-world problems.
            </p>

            <div className="space-y-3 font-mono text-sm mb-8">
              <a href="mailto:nagavenkatasaipotluri@gmail.com" className="flex items-center gap-3 text-ink-muted hover:text-accent transition-colors">
                <Mail size={16} className="text-accent" /> nagavenkatasaipotluri@gmail.com
              </a>
              <a href="tel:+916302543156" className="flex items-center gap-3 text-ink-muted hover:text-accent transition-colors">
                <Phone size={16} className="text-accent" /> +91 6302543156
              </a>
              <a href="https://www.nagavenkatasai.me" className="flex items-center gap-3 text-ink-muted hover:text-accent transition-colors break-all">
                <Globe size={16} className="text-accent shrink-0" /> www.nagavenkatasai.me
              </a>
            </div>

            <div className="flex gap-4 mb-8 font-mono text-sm">
              <a href="https://github.com/Potluri-Naga-Venkata-Sai" className="px-3 py-1 rounded-md border border-border hover:border-accent hover:text-accent transition-colors">GitHub</a>
              <a href="https://www.linkedin.com/in/naga-venkata-sai-potluri/" className="px-3 py-1 rounded-md border border-border hover:border-accent hover:text-accent transition-colors">LinkedIn</a>
              <a href="https://x.com/Pnvs0954" className="px-3 py-1 rounded-md border border-border hover:border-accent hover:text-accent transition-colors">X</a>
            </div>

            <div className="pt-6 border-t border-border flex items-center gap-4">
              <div className="p-2 rounded-lg bg-canvas border border-border text-accent"><GraduationCap size={24} /></div>
              <div>
                <p className="text-ink-primary font-bold text-sm">B.Tech Computer Science Engineering</p>
                <p className="text-ink-muted text-xs font-mono mt-1">Class of 2027</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
