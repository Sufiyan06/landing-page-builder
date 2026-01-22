import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import TheShift from "@/components/landing/TheShift";
import Services from "@/components/landing/Services";
import WhyNow from "@/components/landing/WhyNow";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-white">
      <Navbar />
      <Hero />
      <TheShift />
      <Services />
      <WhyNow />
      <Footer />
    </div>
  );
}
