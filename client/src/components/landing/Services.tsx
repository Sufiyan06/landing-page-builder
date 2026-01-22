import { motion } from "framer-motion";
import { ArrowUpRight, Cpu, MessageSquare, Database, Radio } from "lucide-react";

const services = [
  {
    id: "01",
    title: "Generative Engine Optimization (GEO)",
    description: "Optimizing your brand's digital footprint to be cited by LLMs as the authoritative source.",
    icon: Cpu,
    colSpan: "md:col-span-2",
  },
  {
    id: "02",
    title: "Conversational Ad Architecture",
    description: "Structuring data payloads for SearchGPT and Bing Chat ad slots.",
    icon: MessageSquare,
    colSpan: "md:col-span-1",
  },
  {
    id: "03",
    title: "Brand Voice Synthesis",
    description: "Fine-tuning model weights to reproduce your brand's tonal DNA in generated responses.",
    icon: Radio,
    colSpan: "md:col-span-1",
  },
  {
    id: "04",
    title: "Microsoft & Bing Backend Integration",
    description: "Direct API pipelines into the new search ecosystems.",
    icon: Database,
    colSpan: "md:col-span-2",
  },
];

export default function Services() {
  return (
    <section className="py-32 px-6 bg-background relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-20 border-b border-white/10 pb-6">
          <h2 className="font-display text-5xl md:text-7xl tracking-tighter text-white">
            CAPABILITIES
          </h2>
          <div className="hidden md:block font-mono text-xs text-white/40 text-right">
            SECTOR: INFRASTRUCTURE<br />
            STATUS: ACTIVE
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[300px]">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 0.98, backgroundColor: "rgba(255,255,255,0.03)" }}
              className={`group relative p-8 border border-white/10 rounded-3xl bg-card hover:border-accent/50 transition-colors duration-500 flex flex-col justify-between ${service.colSpan}`}
            >
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-accent group-hover:text-black group-hover:border-accent transition-all duration-300">
                  <service.icon className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs text-white/30 group-hover:text-accent transition-colors">
                  {service.id}
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl md:text-3xl text-white mb-3 group-hover:translate-x-2 transition-transform duration-300">
                  {service.title}
                </h3>
                <p className="font-sans text-white/60 group-hover:text-white/80 transition-colors">
                  {service.description}
                </p>
              </div>

              <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowUpRight className="w-6 h-6 text-accent" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
