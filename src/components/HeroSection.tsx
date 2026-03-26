import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Modern luxury interior design"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-accent font-display font-semibold text-sm tracking-[0.3em] uppercase mb-6"
        >
          ISO Certified UPVC Doors & Windows
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-primary-foreground leading-tight mb-6"
        >
          Transforming Spaces
          <br />
          <span className="text-accent">with Excellence</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-primary-foreground/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-body"
        >
          Premium interior design, UPVC doors & windows, and construction solutions
          in Gobichettipalayam, Tamil Nadu.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#contact"
            className="inline-flex items-center justify-center bg-accent text-accent-foreground px-8 py-4 rounded-full text-base font-display font-semibold hover:bg-red-light transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            Get a Quote
          </a>
          <a
            href="#projects"
            className="inline-flex items-center justify-center border-2 border-primary-foreground/30 text-primary-foreground px-8 py-4 rounded-full text-base font-display font-semibold hover:bg-primary-foreground/10 transition-all duration-300"
          >
            View Projects
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-primary-foreground/50 text-xs tracking-widest uppercase font-body">Scroll</span>
        <ChevronDown className="w-5 h-5 text-primary-foreground/50 animate-scroll-indicator" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
