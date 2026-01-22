import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col justify-between min-h-[40vh]">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h2 className="font-display text-4xl text-white mb-6">NEXT_AGENCY</h2>
            <p className="text-white/40 max-w-sm">
              Infrastructure for the conversational web.
              <br />
              San Francisco, CA
            </p>
          </div>
          
          <div className="flex flex-col gap-4">
            <div className="font-mono text-xs text-white/40 uppercase mb-2">Sitemap</div>
            {['Manifesto', 'Services', 'Case Studies', 'Research'].map((item) => (
              <a key={item} href="#" className="text-white/80 hover:text-accent transition-colors flex items-center gap-2 group">
                {item}
                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <div className="font-mono text-xs text-white/40 uppercase mb-2">Legal</div>
            <a href="#" className="text-white/80 hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/80 hover:text-accent transition-colors">Terms of Service</a>
          </div>
        </div>

        <div className="flex items-end justify-between mt-20 pt-10 border-t border-white/5">
          <div className="font-mono text-[10px] text-white/30">
            © 2024 NEXT AGENCY SYSTEMS. ALL RIGHTS RESERVED.
          </div>
          
          <div className="flex items-center gap-3 px-4 py-2 border border-white/10 rounded-full bg-white/5">
             <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
             <span className="font-mono text-[10px] text-white/60 tracking-wider">
               SYSTEM: OPERATIONAL / MONITORING SEARCHGPT
             </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
