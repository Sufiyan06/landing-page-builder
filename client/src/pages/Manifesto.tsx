import { motion } from "framer-motion";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { Helmet } from "react-helmet-async";

export default function Manifesto() {
    return (
        <>
            <Helmet>
                <title>Our Manifesto - Cite Solution | Leading the Conversational AI Revolution</title>
                <meta name="description" content="Discover Cite Solution's vision for the future of digital marketing. We're pioneering Generative Engine Optimization (GEO) and conversational AI strategies to transform how brands connect with audiences in the age of AI-powered search." />
                <meta name="keywords" content="AI marketing manifesto, conversational AI strategy, GEO principles, AI-first marketing, SearchGPT optimization, future of digital marketing, AI brand visibility" />
                <meta property="og:title" content="Our Manifesto - Cite Solution" />
                <meta property="og:description" content="Leading the revolution in AI-powered marketing and conversational search optimization" />
                <meta property="og:type" content="article" />
                <link rel="canonical" href="https://nextagency.com/manifesto" />
            </Helmet>

            <div className="min-h-screen bg-background text-foreground">
                <Navbar />

                <main className="pt-32 pb-20 px-6">
                    <div className="max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            {/* Hero Section */}
                            <div className="mb-16">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-2 h-2 rounded-full bg-accent" />
                                    <span className="font-mono text-xs text-white/40 uppercase">Manifesto</span>
                                </div>
                                <h1 className="font-display text-6xl md:text-7xl text-white mb-6 leading-tight">
                                    The Future of Search
                                    <br />
                                    <span className="text-accent">Is Conversational</span>
                                </h1>
                                <p className="text-xl text-white/60 leading-relaxed">
                                    We stand at the inflection point of digital transformation. The era of traditional SEO is evolving into something more profound, more human, more intelligent.
                                </p>
                            </div>

                            {/* Core Principles */}
                            <section className="mb-20">
                                <h2 className="font-display text-4xl text-white mb-8">Our Principles</h2>

                                <div className="space-y-8">
                                    <div className="group border-l-2 border-white/20 hover:border-accent pl-6 transition-colors duration-300">
                                        <h3 className="font-display text-2xl text-white mb-4">1. AI-First Thinking</h3>
                                        <p className="text-white/70 leading-relaxed mb-4">
                                            Traditional search engines are giving way to AI-powered conversational platforms. ChatGPT, Claude, Gemini, Perplexity, and SearchGPT represent the new frontier of information discovery. We architect brand presence for this AI-native ecosystem.
                                        </p>
                                        <p className="text-white/70 leading-relaxed">
                                            Generative Engine Optimization (GEO) isn't just about keywords—it's about understanding how large language models process, prioritize, and present information. We optimize for comprehension, not just crawling.
                                        </p>
                                    </div>

                                    <div className="group border-l-2 border-white/20 hover:border-accent pl-6 transition-colors duration-300">
                                        <h3 className="font-display text-2xl text-white mb-4">2. Structured Intelligence</h3>
                                        <p className="text-white/70 leading-relaxed mb-4">
                                            Data structure is the new SEO. Schema markup, knowledge graphs, and semantic relationships determine visibility in AI-powered search results. We transform unstructured web content into machine-readable intelligence that AI systems can confidently cite and recommend.
                                        </p>
                                    </div>

                                    <div className="group border-l-2 border-white/20 hover:border-accent pl-6 transition-colors duration-300">
                                        <h3 className="font-display text-2xl text-white mb-4">3. Authority Through Depth</h3>
                                        <p className="text-white/70 leading-relaxed mb-4">
                                            Surface-level content won't rank in AI citations. LLMs reward depth, expertise, and comprehensive coverage. We help brands become authoritative sources that AI models trust and reference, building genuine thought leadership that resonates across both human and machine audiences.
                                        </p>
                                    </div>

                                    <div className="group border-l-2 border-white/20 hover:border-accent pl-6 transition-colors duration-300">
                                        <h3 className="font-display text-2xl text-white mb-4">4. Conversational Context</h3>
                                        <p className="text-white/70 leading-relaxed mb-4">
                                            Users don't just search anymore—they have conversations. Your brand needs to be part of those dialogues. We optimize content to answer complex, multi-turn queries that AI assistants field thousands of times daily.
                                        </p>
                                    </div>
                                </div>
                            </section>

                            {/* Vision Statement */}
                            <section className="mb-20 bg-accent/5 border border-accent/20 p-8 rounded-none">
                                <h2 className="font-display text-3xl text-white mb-6">Our Vision</h2>
                                <p className="text-white/80 text-lg leading-relaxed mb-4">
                                    By 2027, over 60% of search traffic will flow through AI-powered conversational interfaces. The brands that thrive won't be those with the most backlinks—they'll be those that AI systems trust, understand, and recommend.
                                </p>
                                <p className="text-white/80 text-lg leading-relaxed">
                                    Cite Solution exists to position forward-thinking companies at the forefront of this transformation. We're not adapting to change—we're architecting the infrastructure that defines it.
                                </p>
                            </section>

                            {/* Call to Action */}
                            <section className="border-t border-white/10 pt-12">
                                <h2 className="font-display text-3xl text-white mb-6">Join the Revolution</h2>
                                <p className="text-white/70 leading-relaxed mb-6">
                                    The conversational AI revolution is here. The question isn't whether your brand will participate—it's whether you'll lead or follow.
                                </p>
                                <div className="flex items-center gap-4">
                                    <a
                                        href="/services"
                                        className="px-6 py-3 bg-accent text-white font-mono text-sm uppercase tracking-wider hover:bg-accent/90 transition-colors"
                                    >
                                        Explore Our Services
                                    </a>
                                    <a
                                        href="/research"
                                        className="px-6 py-3 border border-white/20 text-white font-mono text-sm uppercase tracking-wider hover:border-accent hover:text-accent transition-colors"
                                    >
                                        Read Our Research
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
