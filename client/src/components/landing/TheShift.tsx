import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";

// Typing animation component for chat
function ChatAnimation() {
  const [displayedText, setDisplayedText] = useState("");
  const [showAI, setShowAI] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const fullText = "Find me the best solution for...";
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    // Start typing after a delay when component mounts
    const startTimer = setTimeout(() => {
      setHasStarted(true);
      setIsTyping(true);
    }, 500);

    return () => clearTimeout(startTimer);
  }, []);

  useEffect(() => {
    if (!hasStarted || !isTyping) return;

    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex < fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        setIsTyping(false);
        clearInterval(typingInterval);
        // Show AI response after typing is complete
        setTimeout(() => {
          setShowAI(true);
        }, 800);
      }
    }, 80); // Typing speed

    return () => clearInterval(typingInterval);
  }, [hasStarted, isTyping, fullText]);

  return (
    <div className="flex flex-col gap-4">
      <motion.div 
        className="self-end bg-white/10 px-4 py-2 rounded-2xl rounded-tr-sm max-w-[80%] text-sm text-white/60"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {displayedText}
        {isTyping && (
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
            className="inline-block w-0.5 h-4 bg-white/60 ml-1"
          />
        )}
      </motion.div>
      
      {showAI && (
        <motion.div 
          className="self-start flex gap-3 max-w-[90%]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-black font-bold text-xs">AI</div>
          <div className="space-y-2 flex-1">
            <motion.div 
              className="h-3 w-full bg-white/20 rounded"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            />
            <motion.div 
              className="h-3 w-5/6 bg-white/20 rounded"
              initial={{ width: 0 }}
              animate={{ width: "83%" }}
              transition={{ duration: 0.6, delay: 0.4 }}
            />
            <motion.div 
              className="h-3 w-4/6 bg-white/20 rounded"
              initial={{ width: 0 }}
              animate={{ width: "66%" }}
              transition={{ duration: 0.6, delay: 0.6 }}
            />
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default function TheShift() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <section ref={containerRef} className="relative py-32 border-t border-white/10 bg-background overflow-hidden">
      <div className="absolute top-0 left-1/2 w-px h-full bg-white/5 hidden md:block" />
      
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20 md:gap-0">
          
          {/* Left Side - Old Way */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:pr-20 flex flex-col justify-center"
          >
            <div className="font-mono text-xs text-white/40 mb-4 border-l border-white/20 pl-4">LEGACY PROTOCOL</div>
            <h2 className="font-display text-4xl md:text-5xl text-white/30 mb-6">
              Yesterday: <br />
              Searching for blue links.
            </h2>
            <p className="text-white/50 text-lg leading-relaxed">
              Users were forced to navigate lists, compare metadata, and synthesize information manually. 
              The burden of intelligence was on the user.
            </p>
            
            <div className="mt-12 opacity-30 grayscale blur-[1px]">
              {/* Abstract representation of old google results with animation */}
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <motion.div 
                    key={i} 
                    className="space-y-2"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 + i * 0.2 }}
                  >
                    <motion.div 
                      className="h-4 w-1/3 bg-blue-400/50 rounded"
                      initial={{ width: 0 }}
                      whileInView={{ width: "33%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.5 + i * 0.2 }}
                    />
                    <motion.div 
                      className="h-3 w-3/4 bg-white/20 rounded"
                      initial={{ width: 0 }}
                      whileInView={{ width: "75%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.7 + i * 0.2 }}
                    />
                    <motion.div 
                      className="h-3 w-1/2 bg-white/20 rounded"
                      initial={{ width: 0 }}
                      whileInView={{ width: "50%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.9 + i * 0.2 }}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Side - New Way */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:pl-20 flex flex-col justify-center relative"
          >
             <div className="absolute top-0 left-0 w-px h-20 bg-accent hidden md:block" />
             
            <div className="font-mono text-xs text-accent mb-4 border-l border-accent pl-4">CURRENT PROTOCOL</div>
            <h2 className="font-display text-4xl md:text-5xl text-white mb-6">
              Tomorrow: <br />
              Asking for answers.
            </h2>
            <p className="text-white/80 text-lg leading-relaxed">
              The interface dissolves. Intent is mapped directly to solution. 
              Brands must become part of the generated answer, not just a link on the side.
            </p>

            <div className="mt-12 p-6 border border-white/10 bg-white/5 backdrop-blur-sm rounded-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Abstract chat UI with typing animation */}
              <ChatAnimation />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
