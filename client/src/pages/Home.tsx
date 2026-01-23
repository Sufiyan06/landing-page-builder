import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import TheShift from "@/components/landing/TheShift";
import Services from "@/components/landing/Services";
import WhyNow from "@/components/landing/WhyNow";
import Footer from "@/components/landing/Footer";
import { Helmet } from "react-helmet-async";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Cite Solution - AI Marketing & Generative Engine Optimization (GEO) Experts</title>
        <meta name="description" content="Leading AI marketing agency specializing in Generative Engine Optimization (GEO). Maximize your brand visibility in ChatGPT, Claude, SearchGPT, Perplexity & Gemini. Expert conversational search optimization and AI-first marketing strategies." />
        <meta name="keywords" content="GEO, generative engine optimization, AI marketing, ChatGPT SEO, SearchGPT optimization, conversational search, AI search optimization, LLM marketing, AI visibility, ChatGPT marketing, Claude optimization, Perplexity SEO" />
        <meta property="og:title" content="Cite Solution - AI Marketing & GEO Experts" />
        <meta property="og:description" content="Transform your brand's AI visibility with expert Generative Engine Optimization strategies" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://nextagency.com" />
        <link rel="canonical" href="https://nextagency.com" />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-white">
        <Navbar />
        <Hero />
        <TheShift />
        <Services />
        <WhyNow />
        <Footer />
      </div>
    </>
  );
}
