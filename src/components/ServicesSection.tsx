import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Paintbrush, DoorOpen, HardHat } from "lucide-react";

const services = [
  {
    icon: Paintbrush,
    title: "Interior Designing",
    desc: "Transform your living spaces with our expert interior design services. From concept to completion, we create stunning, functional interiors.",
  },
  {
    icon: DoorOpen,
    title: "UPVC Doors & Windows",
    desc: "ISO-certified UPVC solutions offering superior insulation, durability, and modern aesthetics for residential and commercial spaces.",
  },
  {
    icon: HardHat,
    title: "Construction Services",
    desc: "End-to-end construction solutions with quality craftsmanship, from foundations to finishing, delivered on time and on budget.",
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-accent font-display font-semibold text-sm tracking-[0.2em] uppercase mb-4">
            What We Do
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground">
            Our Services
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group glass-card rounded-2xl p-8 hover-lift cursor-pointer relative overflow-hidden"
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/0 group-hover:from-accent/5 group-hover:to-transparent transition-all duration-500 rounded-2xl" />

              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 group-hover:bg-accent/20 flex items-center justify-center mb-6 transition-colors duration-500">
                  <service.icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-display font-bold text-xl text-foreground mb-3 group-hover:text-accent transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
