import { FileCode, ExternalLink } from 'lucide-react';

const projects = [
  {
    icon: "🤖",
    title: "Yintern",
    desc1: "Engineered an end-to-end AI agent for automated candidate discovery, matching, and engagement, integrating semantic search and conversational outreach simulations.",
    tags: ["< > Python", "LLMs & LangChain", "Vector DB"],
    desc2: "Reduces manual screening effort by 38% and generates ranked shortlists, maintaining privacy via a Trusted Execution Environment.",
  },
  {
    icon: "🏆",
    title: "KudosDev",
    desc1: "Spearheaded a full-stack platform enabling developers to showcase achievements, earn peer recognition, and establish verifiable professional identities.",
    tags: ["< > React & TypeScript", "Node.js", "PostgreSQL"],
    desc2: "Facilitates developer engagement and seamless user experiences across a scalable PostgreSQL-backed architecture.",
  },
  {
    icon: "🗿",
    title: "RichPerson",
    desc1: "Designed a voice chatbot pipeline combining STT, Wav2Vec2-based ASR, LLM inference, and TTS for low-latency Hindi conversations.",
    tags: ["< > Python", "Wav2Vec2 & LLM", "Real-time Inference"],
    desc2: "Reduces phoneme error rate by 15% and implements a dual-LLM fallback strategy.",
  }
];

export default function Projects() {
  return (
    <div className="max-w-3xl mx-auto px-6 pb-32 relative z-10">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-4 h-4 rounded-full bg-accent"></div>
        <h2 className="text-2xl font-bold text-ink-primary tracking-tight">Projects</h2>
      </div>

      <div className="space-y-12">
        {projects.map((project, idx) => (
          <div key={idx} className="relative">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-ink-primary flex items-center gap-2">
                <span>{project.icon}</span> {project.title}
              </h3>
              <div className="flex items-center gap-4 text-ink-muted">
                <a href="#" className="hover:text-ink-primary transition-colors"><FileCode size={18} /></a>
                <a href="#" className="hover:text-ink-primary transition-colors"><ExternalLink size={18} /></a>
              </div>
            </div>
            
            <p className="text-sm text-ink-muted mb-4 leading-relaxed">
              {project.desc1}
            </p>
            
            <div className="flex flex-wrap gap-3 mb-4">
              {project.tags.map((tag, tagIdx) => (
                <span key={tagIdx} className="text-xs font-mono text-accent flex items-center gap-1">
                  {tag.includes('< >') ? '' : <span className="w-1.5 h-1.5 rounded-sm bg-accent opacity-70"></span>}
                  {tag}
                </span>
              ))}
            </div>
            
            <p className="text-xs text-ink-muted/70 leading-relaxed max-w-2xl">
              {project.desc2}
            </p>

            {/* Divider */}
            {idx < projects.length - 1 && (
              <div className="absolute -bottom-6 left-0 right-0 h-px bg-border"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
