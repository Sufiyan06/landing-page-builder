import { motion } from "framer-motion";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { Helmet } from "react-helmet-async";
import { ArrowRight, Sparkles, Database, TrendingUp, MessageSquare } from "lucide-react";

export default function Services() {
    const services = [
        {
            icon: Sparkles,
            title: "Generative Engine Optimization (GEO)",
            description: "Position your brand for maximum visibility in AI-powered search results across ChatGPT, Claude, Gemini, Perplexity, and SearchGPT.",
            features: [
                "AI citation analysis and optimization",
                "Content structuring for LLM comprehension",
                "Knowledge graph development",
                "Brand authority building for AI systems",
                "Prompt response optimization"
            ]
        },
        {
            icon: Database,
            title: "Conversational Ad Architecture",
            description: "Transform your digital presence into machine-readable intelligence that AI platforms can confidently cite and recommend.",
            features: [
                "Advanced schema markup implementation",
                "Semantic data structuring",
                "Entity relationship mapping",
                "Structured content frameworks",
                "AI-ready content formatting"
            ]
        },
        {
            icon: TrendingUp,
            title: "AI Visibility Audit & Strategy",
            description: "Comprehensive analysis of how AI systems perceive, cite, and recommend your brand across conversational platforms.",
            features: [
                "AI citation tracking across major LLMs",
                "Competitive positioning analysis",
                "Content gap identification",
                "Strategic roadmap development",
                "Performance benchmarking"
            ]
        },
        {
            icon: MessageSquare,
            title: "Conversational Content Development",
            description: "Create authoritative, depth-rich content optimized for multi-turn AI conversations and complex query handling.",
            features: [
                "Expert-level content creation",
                "FAQ and Q&A optimization",
                "Multi-intent content structuring",
                "Conversational flow design",
                "Authority-building thought leadership"
            ]
        }
    ];

    return (
        <>
            <Helmet>
                <title>AI Marketing Services - GEO & Conversational Search | NEXT_AGENCY</title>
                <meta name="description" content="Expert Generative Engine Optimization (GEO) services for ChatGPT, Claude, SearchGPT & more. Transform your brand visibility in AI-powered search with data structuring, schema optimization, and conversational content strategies." />
                <meta name="keywords" content="GEO services, generative engine optimization, AI search optimization, ChatGPT SEO, SearchGPT marketing, conversational AI strategy, schema markup services, AI citation optimization, LLM visibility" />
                <meta property="og:title" content="AI Marketing Services - NEXT_AGENCY" />
                <meta property="og:description" content="Leading GEO and conversational search optimization services" />
                <link rel="canonical" href="https://nextagency.com/services" />
            </Helmet>

            <div className="min-h-screen bg-background text-foreground">
                <Navbar />

                <main className="pt-32 pb-20 px-6">
                    <div className="max-w-7xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            {/* Hero Section */}
                            <div className="mb-20">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-2 h-2 rounded-full bg-accent" />
                                    <span className="font-mono text-xs text-white/40 uppercase">Services</span>
                                </div>
                                <h1 className="font-display text-6xl md:text-7xl text-white mb-6 leading-tight">
                                    Infrastructure for the
                                    <br />
                                    <span className="text-accent">Conversational Web</span>
                                </h1>
                                <p className="text-xl text-white/60 leading-relaxed max-w-3xl">
                                    Comprehensive AI marketing solutions designed to maximize your brand's visibility, authority, and influence across next-generation search platforms including ChatGPT, Claude, SearchGPT, Perplexity, and Gemini.
                                </p>
                            </div>

                            {/* Services Grid */}
                            <div className="space-y-20">
                                {services.map((service, index) => {
                                    const Icon = service.icon;
                                    return (
                                        <motion.div
                                            key={service.title}
                                            initial={{ opacity: 0, y: 30 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.8, delay: index * 0.1 }}
                                            className="border border-white/10 p-8 md:p-12 hover:border-accent/40 transition-colors"
                                        >
                                            <div className="flex items-start gap-6">
                                                <div className="p-4 bg-accent/10 border border-accent/20">
                                                    <Icon className="w-8 h-8 text-accent" />
                                                </div>
                                                <div className="flex-1">
                                                    <h2 className="font-display text-3xl md:text-4xl text-white mb-4">
                                                        {service.title}
                                                    </h2>
                                                    <p className="text-white/70 text-lg leading-relaxed mb-8">
                                                        {service.description}
                                                    </p>

                                                    <div className="space-y-3">
                                                        <div className="font-mono text-xs text-white/40 uppercase mb-4">
                                                            Core Capabilities
                                                        </div>
                                                        {service.features.map((feature) => (
                                                            <div key={feature} className="flex items-center gap-3">
                                                                <ArrowRight className="w-4 h-4 text-accent" />
                                                                <span className="text-white/80">{feature}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            {/* Process Section */}
                            <section className="mt-32 mb-20">
                                <h2 className="font-display text-4xl md:text-5xl text-white mb-12">
                                    Our Process
                                </h2>
                                <div className="grid md:grid-cols-3 gap-8">
                                    {[
                                        {
                                            step: "01",
                                            title: "Audit & Analysis",
                                            description: "Deep analysis of your current AI visibility, citation patterns, and competitive positioning across major language models."
                                        },
                                        {
                                            step: "02",
                                            title: "Strategy & Architecture",
                                            description: "Custom GEO roadmap with data structuring, content optimization, and technical implementation plans tailored to your goals."
                                        },
                                        {
                                            step: "03",
                                            title: "Implementation & Growth",
                                            description: "Systematic execution with continuous monitoring, optimization, and reporting on AI citation performance and brand authority."
                                        }
                                    ].map((phase) => (
                                        <div key={phase.step} className="border-l-2 border-accent pl-6">
                                            <div className="font-mono text-accent text-sm mb-2">{phase.step}</div>
                                            <h3 className="font-display text-2xl text-white mb-3">{phase.title}</h3>
                                            <p className="text-white/70 leading-relaxed">{phase.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* CTA Section */}
                            <section className="border-t border-white/10 pt-16">
                                <div className="bg-accent/5 border border-accent/20 p-12 text-center">
                                    <h2 className="font-display text-4xl text-white mb-4">
                                        Ready to Lead the AI Revolution?
                                    </h2>
                                    <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
                                        Let's build your brand's infrastructure for the conversational web. Schedule a strategic consultation to explore how GEO can transform your digital presence.
                                    </p>
                                    <a
                                        href="/#contact"
                                        className="inline-block px-8 py-4 bg-accent text-white font-mono text-sm uppercase tracking-wider hover:bg-accent/90 transition-colors"
                                    >
                                        Request Consultation
                                    </a>
                                </div>
                            </section>
                        </motion.div>
                    </div>
                </main>

                <Footer />
            </div>
        </>
    );
}
