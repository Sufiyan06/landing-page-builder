import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden pt-20">
      {/* Background Grid Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-white/5" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-white/5" />
        <div className="absolute top-1/2 left-0 w-full h-px bg-white/5" />
      </div>

      <div className="z-10 flex flex-col items-center text-center max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-mono text-accent text-xs md:text-sm tracking-[0.2em] mb-8 uppercase"
        >
          /// Conversational Infrastructure
        </motion.div>

        <h1 className="font-display font-medium text-5xl md:text-7xl lg:text-9xl leading-[0.9] tracking-tighter text-white mb-8 text-balance">
          <motion.span
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="block"
          >
            THE ERA OF
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            className="block text-white/40"
          >
            KEYWORDS
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
            className="block"
          >
            IS OVER
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="font-sans text-lg md:text-xl text-white/60 max-w-2xl leading-relaxed mb-12"
        >
          We build the infrastructure for the next shift in global attention: 
          <span className="text-white"> Conversational Search</span> & <span className="text-white">Generative Ads</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1.2 }}
        >
          <Button 
            size="lg"
            className="group relative px-8 py-6 bg-white text-black hover:bg-accent hover:text-white rounded-none transition-all duration-300 text-lg font-medium"
            asChild
          >
            <Link href="/contact">
              <span className="relative z-10 flex items-center gap-2">
                INITIATE SEQUENCE <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </Button>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-6 md:left-10 font-mono text-[10px] text-white/30 flex flex-col gap-1">
        <span>SCROLL_Y: DETECTED</span>
        <span>LAT: 31.9523° S</span>
      </div>
      
      <div className="absolute bottom-10 right-6 md:right-10 font-mono text-[10px] text-white/30 text-right flex flex-col gap-1">
        <span>INDEX: 001</span>
        <span>SYSTEM: READY</span>
      </div>
    </section>
  );
}
