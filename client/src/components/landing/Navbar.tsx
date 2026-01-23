import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 mix-blend-difference"
    >
      <Link href="/" className="flex items-center gap-2 cursor-pointer">
        <span className="font-display font-bold text-2xl tracking-tighter text-white">Cite Solution</span>
        <span className="hidden md:inline-flex items-center justify-center px-2 py-0.5 rounded-full border border-white/20 text-[10px] font-mono text-white/60">
          V1.0
        </span>
      </Link>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-xs text-white/80">SYSTEM OPERATIONAL</span>
        </div>
        <Button
          variant="outline"
          className="rounded-none border-white/20 bg-transparent text-white hover:bg-accent hover:border-accent hover:text-white transition-all duration-300 font-mono text-xs uppercase tracking-wider"
          asChild
        >
          <Link href="/contact">Contact Us</Link>
        </Button>
      </div>
    </motion.nav>
  );
}
