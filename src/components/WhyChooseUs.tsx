import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle, Clock, ThumbsUp, Building2, Shield, Award, Sparkles, Ruler } from "lucide-react";
import why1 from "@/assets/why-1.jpg";
import why2 from "@/assets/why-2.jpg";
import why3 from "@/assets/why-3.jpg";
import why4 from "@/assets/why-4.jpg";

const stats = [
  { icon: Building2, value: 500, suffix: "+", label: "Projects Completed" },
  { icon: ThumbsUp, value: 350, suffix: "+", label: "Happy Clients" },
  { icon: Clock, value: 10, suffix: "+", label: "Years Experience" },
  { icon: CheckCircle, value: 100, suffix: "%", label: "Quality Assured" },
];

const reasons = [
  {
    icon: Shield,
    title: "ISO Certified",
    desc: "Internationally recognized quality standards ensuring excellence in every project we deliver.",
    number: "01",
    image: why1,
  },
  {
    icon: Award,
    title: "Award-Winning Designs",
    desc: "Our creative team brings fresh, innovative ideas that transform ordinary spaces into extraordinary ones.",
    number: "02",
    image: why2,
  },
  {
    icon: Sparkles,
    title: "Premium Materials",
    desc: "We source only the finest materials to ensure durability, beauty, and lasting value for your investment.",
    number: "03",
    image: why3,
  },
  {
    icon: Ruler,
    title: "Precision Craftsmanship",
    desc: "Every detail is meticulously planned and executed with millimeter-level precision and care.",
    number: "04",
    image: why4,
  },
];

const AnimatedCounter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const WhyChooseUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding relative overflow-hidden bg-secondary" ref={ref}>
      <div className="container mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-accent font-display font-semibold text-sm tracking-[0.2em] uppercase mb-4">
            Why Us
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-5">
            Why Choose JS Building Solutions
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base leading-relaxed">
            We combine creativity, precision, and passion to deliver interior spaces that inspire and elevate everyday living.
          </p>
        </motion.div>

        {/* Reasons - Alternating image + text rows */}
        <div className="space-y-20 mb-24">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className={`flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-8 md:gap-12`}
            >
              {/* Image */}
              <div className="md:w-1/2 w-full">
                <motion.div
                  className="relative rounded-2xl overflow-hidden group"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                >
                  <img
                    src={reason.image}
                    alt={reason.title}
                    loading="lazy"
                    width={768}
                    height={512}
                    className="w-full h-64 md:h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
                  <span className="absolute bottom-4 right-5 text-accent/30 font-display font-black text-7xl leading-none select-none">
                    {reason.number}
                  </span>
                </motion.div>
              </div>

              {/* Text content */}
              <div className="md:w-1/2 w-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                    <reason.icon className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-accent font-display font-semibold text-xs tracking-[0.15em] uppercase">
                    Step {reason.number}
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-3">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground text-base leading-relaxed max-w-md">
                  {reason.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
              className="glass-card rounded-2xl p-8 text-center hover-lift"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-5 h-5 text-accent" />
              </div>
              <div className="text-3xl md:text-4xl font-display font-bold text-foreground mb-1">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-muted-foreground font-display font-medium text-xs tracking-wide uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
