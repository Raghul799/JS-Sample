import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground py-16 px-6">
    <div className="container mx-auto">
      <div className="grid md:grid-cols-3 gap-12 mb-12">
        <div>
          <h3 className="text-2xl font-display font-bold mb-4">
            JS<span className="text-accent">.</span> Building Solutions
          </h3>
          <p className="text-primary-foreground/60 text-sm leading-relaxed">
            ISO Certified UPVC Doors & Windows. Premium interior design and construction solutions in Tamil Nadu.
          </p>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">Quick Links</h4>
          <div className="space-y-2">
            {["Home", "About", "Services", "Projects", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="block text-primary-foreground/60 hover:text-accent text-sm transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">Contact Info</h4>
          <div className="space-y-3 text-sm text-primary-foreground/60">
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-accent" />
              <a href="tel:+918903993572" className="hover:text-accent transition-colors">+91 89039 93572</a>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-accent" />
              <span>info@jsbuildingsolutions.com</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-accent" />
              <span>Gobichettipalayam, Tamil Nadu</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 pt-8 text-center text-sm text-primary-foreground/40">
        © {new Date().getFullYear()} JS Building Solutions. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
