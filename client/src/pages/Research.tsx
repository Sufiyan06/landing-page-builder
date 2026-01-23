import { motion } from "framer-motion";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { Helmet } from "react-helmet-async";
import { FileText, TrendingUp, Brain, Sparkles } from "lucide-react";

export default function Research() {
    const researchPapers = [
        {
            icon: Brain,
            title: "The Evolution of Search: From Keywords to Conversations",
            date: "January 2024",
            readTime: "12 min read",
            excerpt: "An in-depth analysis of how large language models are transforming information discovery, the decline of traditional SEO metrics, and the rise of conversational search paradigms. This comprehensive study examines user behavior shifts across ChatGPT, Claude, Perplexity, and SearchGPT.",
            tags: ["AI Search", "User Behavior", "Market Trends"],
            stats: {
                views: "24.5K",
                citations: "147"
            }
        },
        {
            icon: TrendingUp,
            title: "GEO Performance Metrics: Measuring Success in AI-Powered Search",
            date: "December 2023",
            readTime: "15 min read",
            excerpt: "Establishing new frameworks for measuring brand visibility and authority in generative AI systems. We introduce novel KPIs including Citation Frequency Score, AI Authority Index, and Conversational Share of Voice—metrics designed for the post-SEO era.",
            tags: ["GEO", "Analytics", "Performance"],
            stats: {
                views: "31.2K",
                citations: "203"
            }
        },
        {
            icon: Sparkles,
            title: "Schema Markup for LLM Optimization: A Technical Deep Dive",
            date: "November 2023",
            readTime: "20 min read",
            excerpt: "Technical research into how structured data influences LLM citation behavior. Includes analysis of schema.org implementations, knowledge graph structures, and entity relationships that maximize AI comprehension and recommendation probability.",
            tags: ["Technical SEO", "Structured Data", "Implementation"],
            stats: {
                views: "18.7K",
                citations: "89"
            }
        },
        {
            icon: FileText,
            title: "The AI Citation Economy: Understanding Brand Value in Conversational Platforms",
            date: "October 2023",
            readTime: "18 min read",
            excerpt: "Economic analysis of brand mentions and recommendations within AI systems. Explores the correlation between AI citation frequency and business outcomes including traffic, conversions, and brand equity in a post-traditional-search landscape.",
            tags: ["Economics", "Brand Strategy", "ROI"],
            stats: {
                views: "27.3K",
                citations: "156"
            }
        }
    ];

    const insights = [
        {
            stat: "67%",
            description: "of consumers now use AI chatbots for product research before purchasing"
        },
        {
            stat: "43%",
            description: "decline in traditional search engine usage among Gen Z and Millennials"
        },
        {
            stat: "312%",
            description: "growth in monthly active users across major AI search platforms (2023-2024)"
        },
        {
            stat: "89%",
            description: "of marketing leaders plan to invest in GEO strategies within the next 18 months"
        }
    ];

    return (
        <>
            <Helmet>
                <title>AI Search Research & GEO Insights | Cite Solution</title>
                <meta name="description" content="Leading research on Generative Engine Optimization (GEO), AI search trends, and conversational marketing. Access white papers, case studies, and data-driven insights on ChatGPT optimization, SearchGPT strategies, and the future of AI-powered discovery." />
                <meta name="keywords" content="GEO research, AI search trends, conversational search data, ChatGPT user behavior, SearchGPT statistics, LLM optimization research, AI marketing insights, schema markup studies, citation economy" />
                <meta property="og:title" content="Research & Insights - Cite Solution" />
                <meta property="og:description" content="Data-driven research on AI search and GEO strategies" />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://nextagency.com/research" />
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
                                    <span className="font-mono text-xs text-white/40 uppercase">Research & Insights</span>
                                </div>
                                <h1 className="font-display text-6xl md:text-7xl text-white mb-6 leading-tight">
                                    Data-Driven Insights
                                    <br />
                                    <span className="text-accent">for AI-First Marketing</span>
                                </h1>
                                <p className="text-xl text-white/60 leading-relaxed max-w-3xl">
                                    Comprehensive research, market analysis, and thought leadership on Generative Engine Optimization (GEO), conversational search trends, and the future of AI-powered information discovery.
                                </p>
                            </div>

                            {/* Key Insights */}
                            <section className="mb-32">
                                <h2 className="font-display text-3xl text-white mb-12">Market Intelligence</h2>
                                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                                    {insights.map((insight) => (
                                        <div key={insight.description} className="border border-white/10 p-8 bg-white/5 hover:border-accent/40 transition-colors">
                                            <div className="font-display text-5xl text-accent mb-4">
                                                {insight.stat}
                                            </div>
                                            <p className="text-white/70 text-sm leading-relaxed">
                                                {insight.description}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Featured Research */}
                            <section className="mb-20">
                                <div className="flex items-center justify-between mb-12">
                                    <h2 className="font-display text-4xl text-white">Featured Research</h2>
                                    <div className="font-mono text-xs text-white/40 uppercase">
                                        {researchPapers.length} Publications
                                    </div>
                                </div>

                                <div className="space-y-8">
                                    {researchPapers.map((paper, index) => {
                                        const Icon = paper.icon;
                                        return (
                                            <motion.article
                                                key={paper.title}
                                                initial={{ opacity: 0, y: 30 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.8, delay: index * 0.1 }}
                                                className="border border-white/10 p-8 md:p-10 hover:border-accent/40 transition-all group cursor-pointer"
                                            >
                                                <div className="flex items-start gap-6">
                                                    <div className="p-4 bg-accent/10 border border-accent/20 group-hover:bg-accent/20 transition-colors">
                                                        <Icon className="w-8 h-8 text-accent" />
                                                    </div>

                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-4 mb-4">
                                                            <span className="font-mono text-xs text-white/40">{paper.date}</span>
                                                            <span className="font-mono text-xs text-white/40">•</span>
                                                            <span className="font-mono text-xs text-white/40">{paper.readTime}</span>
                                                        </div>

                                                        <h3 className="font-display text-3xl text-white mb-4 group-hover:text-accent transition-colors">
                                                            {paper.title}
                                                        </h3>

                                                        <p className="text-white/70 leading-relaxed mb-6">
                                                            {paper.excerpt}
                                                        </p>

                                                        <div className="flex items-center justify-between">
                                                            <div className="flex gap-3">
                                                                {paper.tags.map((tag) => (
                                                                    <span
                                                                        key={tag}
                                                                        className="px-3 py-1 border border-white/20 font-mono text-xs text-white/60"
                                                                    >
                                                                        {tag}
                                                                    </span>
                                                                ))}
                                                            </div>

                                                            <div className="flex items-center gap-6">
                                                                <div className="text-right">
                                                                    <div className="font-mono text-sm text-accent">{paper.stats.views}</div>
                                                                    <div className="font-mono text-xs text-white/40">views</div>
                                                                </div>
                                                                <div className="text-right">
                                                                    <div className="font-mono text-sm text-accent">{paper.stats.citations}</div>
                                                                    <div className="font-mono text-xs text-white/40">citations</div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.article>
                                        );
                                    })}
                                </div>
                            </section>

                            {/* Research Areas */}
                            <section className="mb-20">
                                <h2 className="font-display text-4xl text-white mb-12">
                                    Research Focus Areas
                                </h2>
                                <div className="grid md:grid-cols-2 gap-8">
                                    {[
                                        {
                                            title: "AI Search Behavior Analysis",
                                            description: "Understanding how users interact with conversational AI platforms, query patterns in ChatGPT and Claude, and behavioral shifts from traditional search engines."
                                        },
                                        {
                                            title: "LLM Citation Patterns",
                                            description: "Systematic analysis of which content sources, structures, and authority signals influence recommendation probability across major language models."
                                        },
                                        {
                                            title: "Technical GEO Implementation",
                                            description: "Deep-dive technical research into schema markup, structured data, knowledge graphs, and semantic web technologies that enhance AI comprehension."
                                        },
                                        {
                                            title: "ROI & Performance Metrics",
                                            description: "Developing measurable frameworks for GEO success including AI citation tracking, conversational share of voice, and business impact correlation."
                                        }
                                    ].map((area) => (
                                        <div key={area.title} className="border-l-2 border-accent pl-6">
                                            <h3 className="font-display text-2xl text-white mb-3">
                                                {area.title}
                                            </h3>
                                            <p className="text-white/70 leading-relaxed">
                                                {area.description}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Newsletter CTA */}
                            <section className="border border-white/10 p-12 bg-accent/5">
                                <div className="max-w-2xl">
                                    <h2 className="font-display text-4xl text-white mb-4">
                                        Stay Ahead of the Curve
                                    </h2>
                                    <p className="text-white/70 leading-relaxed mb-8">
                                        Subscribe to our research newsletter for monthly insights on AI search trends, GEO strategies, and the evolving landscape of conversational marketing. Join 12,000+ forward-thinking marketers.
                                    </p>
                                    <div className="flex gap-4">
                                        <input
                                            type="email"
                                            placeholder="Enter your email"
                                            className="flex-1 px-6 py-4 bg-background border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-accent"
                                        />
                                        <button className="px-8 py-4 bg-accent text-white font-mono text-sm uppercase tracking-wider hover:bg-accent/90 transition-colors whitespace-nowrap">
                                            Subscribe
                                        </button>
                                    </div>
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
