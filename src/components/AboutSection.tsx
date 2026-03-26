import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Award, Users } from "lucide-react";

const features = [
  { icon: Shield, label: "ISO Certified", desc: "Quality assured standards" },
  { icon: Award, label: "10+ Years", desc: "Industry experience" },
  { icon: Users, label: "500+ Clients", desc: "Happy customers" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-secondary" ref={ref}>
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-accent font-display font-semibold text-sm tracking-[0.2em] uppercase mb-4">
              About Us
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6 leading-tight">
              Building Dreams,
              <br />
              <span className="gradient-text">Crafting Reality</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              JS Building Solutions is a premier interior design and construction
              company based in Gobichettipalayam, Tamil Nadu. With over a decade of
              excellence, we specialize in crafting stunning interiors, installing
              ISO-certified UPVC doors & windows, and delivering world-class
              construction solutions.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our commitment to quality, innovation, and customer satisfaction has
              made us the trusted choice for hundreds of homeowners and businesses
              across the region.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid gap-6"
          >
            {features.map((feat, i) => (
              <motion.div
                key={feat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
                className="glass-card rounded-2xl p-6 flex items-center gap-5 hover-lift"
              >
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <feat.icon className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg text-foreground">{feat.label}</h3>
                  <p className="text-muted-foreground text-sm">{feat.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
