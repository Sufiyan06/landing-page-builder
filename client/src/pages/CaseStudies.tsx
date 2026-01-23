import { motion } from "framer-motion";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { Helmet } from "react-helmet-async";
import { TrendingUp, Users, Zap, Award } from "lucide-react";

export default function CaseStudies() {
    const caseStudies = [
        {
            icon: TrendingUp,
            client: "Enterprise SaaS Platform",
            industry: "B2B Software",
            challenge: "Zero visibility in ChatGPT and Claude responses for high-intent queries in their vertical",
            solution: "Comprehensive GEO implementation including schema markup restructuring, authoritative content development, and knowledge graph optimization",
            results: [
                "287% increase in AI citations within 6 months",
                "Ranked #1 recommendation in ChatGPT for 23 key industry queries",
                "43% increase in qualified organic traffic",
                "Featured in Perplexity and Claude responses for competitive comparisons"
            ],
            metrics: {
                citations: "+287%",
                ranking: "#1",
                traffic: "+43%"
            }
        },
        {
            icon: Users,
            client: "Healthcare Technology Company",
            industry: "HealthTech",
            challenge: "Poor brand recognition in AI-powered medical information queries despite strong domain authority",
            solution: "Medical-grade content optimization, E-A-T (Expertise, Authoritativeness, Trustworthiness) enhancement, and structured clinical data implementation",
            results: [
                "156% growth in AI-generated brand mentions",
                "Cited as authoritative source in 67% of relevant medical AI queries",
                "Improved SearchGPT positioning for 31 healthcare topics",
                "Enhanced trust signals leading to 89% increase in consultation requests"
            ],
            metrics: {
                mentions: "+156%",
                authority: "67%",
                conversions: "+89%"
            }
        },
        {
            icon: Zap,
            client: "Fintech Startup",
            industry: "Financial Services",
            challenge: "Struggling to compete with established brands in AI recommendation engines",
            solution: "Aggressive thought leadership content strategy, financial data structuring, and conversational SEO optimization",
            results: [
                "Achieved top-3 AI citations for 18 competitive financial queries",
                "214% increase in branded search volume",
                "Featured in Gemini and Claude financial planning recommendations",
                "Secured investment after enhanced AI visibility drove brand awareness"
            ],
            metrics: {
                ranking: "Top 3",
                searches: "+214%",
                visibility: "5x"
            }
        },
        {
            icon: Award,
            client: "E-Commerce Retailer",
            industry: "Retail & Commerce",
            challenge: "Product recommendations excluded from AI shopping assistants and conversational commerce platforms",
            solution: "Product schema optimization, review aggregation, conversational commerce content, and AI-friendly product data structuring",
            results: [
                "Products recommended in 134% more AI shopping queries",
                "92% increase in voice commerce conversions",
                "Featured in ChatGPT shopping recommendations for 6 product categories",
                "Reduced customer acquisition cost by 38% through AI-driven discovery"
            ],
            metrics: {
                recommendations: "+134%",
                conversions: "+92%",
                cac: "-38%"
            }
        }
    ];

    return (
        <>
            <Helmet>
                <title>GEO Case Studies & AI Marketing Success Stories | Cite Solution</title>
                <meta name="description" content="Proven results from our Generative Engine Optimization (GEO) campaigns. See how we've helped SaaS, healthcare, fintech, and e-commerce brands achieve 287% increase in AI citations and dominate ChatGPT, SearchGPT, and Claude recommendations." />
                <meta name="keywords" content="GEO case studies, AI marketing results, ChatGPT optimization success, SearchGPT rankings, AI citation increase, conversational search case studies, LLM visibility examples, AI SEO success stories" />
                <meta property="og:title" content="Case Studies - Cite Solution" />
                <meta property="og:description" content="Real results from AI-first marketing strategies" />
                <link rel="canonical" href="https://nextagency.com/case-studies" />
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
                                    <span className="font-mono text-xs text-white/40 uppercase">Case Studies</span>
                                </div>
                                <h1 className="font-display text-6xl md:text-7xl text-white mb-6 leading-tight">
                                    Proven Results in
                                    <br />
                                    <span className="text-accent">AI-Powered Search</span>
                                </h1>
                                <p className="text-xl text-white/60 leading-relaxed max-w-3xl">
                                    See how forward-thinking brands have transformed their digital presence through strategic Generative Engine Optimization (GEO) and conversational search strategies.
                                </p>
                            </div>

                            {/* Success Metrics Overview */}
                            <section className="mb-32">
                                <div className="grid md:grid-cols-4 gap-6">
                                    {[
                                        { metric: "287%", label: "Avg Citation Increase" },
                                        { metric: "67%", label: "Authority Score" },
                                        { metric: "156%", label: "Brand Mention Growth" },
                                        { metric: "43%", label: "Organic Traffic Lift" }
                                    ].map((stat) => (
                                        <div key={stat.label} className="border border-white/10 p-6 bg-white/5">
                                            <div className="font-display text-4xl text-accent mb-2">{stat.metric}</div>
                                            <div className="font-mono text-xs text-white/60 uppercase">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Case Studies */}
                            <div className="space-y-16">
                                {caseStudies.map((study, index) => {
                                    const Icon = study.icon;
                                    return (
                                        <motion.div
                                            key={study.client}
                                            initial={{ opacity: 0, y: 30 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.8, delay: index * 0.1 }}
                                            className="border border-white/10 overflow-hidden"
                                        >
                                            <div className="p-8 md:p-12">
                                                {/* Header */}
                                                <div className="flex items-start gap-6 mb-8">
                                                    <div className="p-4 bg-accent/10 border border-accent/20">
                                                        <Icon className="w-8 h-8 text-accent" />
                                                    </div>
                                                    <div>
                                                        <h2 className="font-display text-3xl text-white mb-2">
                                                            {study.client}
                                                        </h2>
                                                        <div className="font-mono text-sm text-white/40">
                                                            {study.industry}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Challenge & Solution */}
                                                <div className="grid md:grid-cols-2 gap-8 mb-8">
                                                    <div>
                                                        <h3 className="font-mono text-xs text-white/40 uppercase mb-3">
                                                            Challenge
                                                        </h3>
                                                        <p className="text-white/80 leading-relaxed">
                                                            {study.challenge}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <h3 className="font-mono text-xs text-white/40 uppercase mb-3">
                                                            Solution
                                                        </h3>
                                                        <p className="text-white/80 leading-relaxed">
                                                            {study.solution}
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* Key Metrics */}
                                                <div className="bg-accent/5 border border-accent/20 p-6 mb-8">
                                                    <div className="font-mono text-xs text-white/40 uppercase mb-4">
                                                        Key Metrics
                                                    </div>
                                                    <div className="grid grid-cols-3 gap-6">
                                                        {Object.entries(study.metrics).map(([key, value]) => (
                                                            <div key={key}>
                                                                <div className="font-display text-3xl text-accent mb-1">
                                                                    {value}
                                                                </div>
                                                                <div className="font-mono text-xs text-white/60 capitalize">
                                                                    {key.replace(/_/g, ' ')}
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Results */}
                                                <div>
                                                    <h3 className="font-mono text-xs text-white/40 uppercase mb-4">
                                                        Results
                                                    </h3>
                                                    <div className="grid md:grid-cols-2 gap-3">
                                                        {study.results.map((result) => (
                                                            <div key={result} className="flex items-start gap-3">
                                                                <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                                                                <span className="text-white/80">{result}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            {/* Industry Expertise */}
                            <section className="mt-32 mb-20">
                                <h2 className="font-display text-4xl text-white mb-12">
                                    Industry Expertise
                                </h2>
                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {[
                                        "SaaS & Enterprise Software",
                                        "Healthcare & Medical Technology",
                                        "Financial Services & Fintech",
                                        "E-Commerce & Retail",
                                        "Professional Services",
                                        "Technology & Innovation"
                                    ].map((industry) => (
                                        <div key={industry} className="border border-white/10 p-6 hover:border-accent/40 transition-colors">
                                            <span className="text-white/80">{industry}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* CTA */}
                            <section className="border-t border-white/10 pt-16">
                                <div className="text-center">
                                    <h2 className="font-display text-4xl md:text-5xl text-white mb-6">
                                        Ready to See Similar Results?
                                    </h2>
                                    <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
                                        Let's discuss how GEO can transform your brand's visibility in AI-powered search platforms.
                                    </p>
                                    <a
                                        href="/#contact"
                                        className="inline-block px-8 py-4 bg-accent text-white font-mono text-sm uppercase tracking-wider hover:bg-accent/90 transition-colors"
                                    >
                                        Start Your Transformation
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
