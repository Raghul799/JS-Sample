import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle, Clock, ThumbsUp, Building2, Shield, Award, Sparkles, Ruler } from "lucide-react";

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
  },
  {
    icon: Award,
    title: "Award-Winning Designs",
    desc: "Our creative team brings fresh, innovative ideas that transform ordinary spaces into extraordinary ones.",
  },
  {
    icon: Sparkles,
    title: "Premium Materials",
    desc: "We source only the finest materials to ensure durability, beauty, and lasting value for your investment.",
  },
  {
    icon: Ruler,
    title: "Precision Craftsmanship",
    desc: "Every detail is meticulously planned and executed with millimeter-level precision and care.",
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
    <section className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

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

        {/* Reasons grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group flex gap-5 p-6 rounded-2xl border border-border/60 bg-background hover:border-accent/30 hover:shadow-lg transition-all duration-500"
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-accent/10 group-hover:bg-accent group-hover:scale-110 flex items-center justify-center transition-all duration-500">
                <reason.icon className="w-6 h-6 text-accent group-hover:text-accent-foreground transition-colors duration-500" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-foreground mb-1.5 group-hover:text-accent transition-colors duration-300">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {reason.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="relative rounded-3xl bg-primary p-10 md:p-14 overflow-hidden"
        >
          {/* Decorative glow inside stats bar */}
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-accent/5 rounded-full blur-2xl" />

          <div className="relative z-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-5 h-5 text-accent" />
                </div>
                <div className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-1">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-primary-foreground/60 font-display font-medium text-sm">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
