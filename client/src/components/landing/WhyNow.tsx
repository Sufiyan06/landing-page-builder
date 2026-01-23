import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function WhyNow() {
  return (
    <section className="py-32 px-6 bg-accent text-black selection:bg-black selection:text-white overflow-hidden relative">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-8xl md:text-[10rem] leading-[0.8] tracking-tighter mb-8"
          >
            FIRST
            <br />
            MOVERS
            <br />
            WIN.
          </motion.div>
        </div>
        
        <div className="flex flex-col gap-8">
          <p className="font-mono text-lg md:text-xl uppercase tracking-widest border-l-2 border-black pl-6">
            // Manifesto_001
          </p>
          <p className="font-sans text-xl md:text-2xl font-medium leading-relaxed">
            Advertising on AI platforms is just beginning. The brands that define the semantic relationships today will own the answers of tomorrow.
          </p>
          
          <div className="pt-8">
            <Button 
              className="bg-black text-white hover:bg-white hover:text-black rounded-none h-14 px-8 text-lg font-mono uppercase tracking-wider border border-transparent hover:border-black transition-all"
              asChild
            >
              <Link href="/contact">Initiate Consultation</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative large text in background */}
      <div className="absolute bottom-[-10%] right-[-5%] text-[20vw] font-display font-bold text-black/5 pointer-events-none select-none">
        NOW
      </div>
    </section>
  );
}
