import { motion } from "framer-motion";
import { Instagram, ArrowUpRight } from "lucide-react";

const Footer = () => {
  const navLinks = [
    { label: "Home", href: "#" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Pricing", href: "#pricing" },
    { label: "About", href: "#about" },
  ];

  const footerLinks = {
    Contact: ["About Us", "Our Coaches", "Programs & Packages", "Testimonials"],
    About: ["Our Story", "Team", "Careers"],
    Services: ["Web Design", "Product Design", "Branding", "Photo & Film", "Creative Direction"],
    Portfolio: ["All Projects", "Featured Work", "Case Studies"],
  };

  return (
    <footer id="contact" className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-card rounded-3xl p-8 md:p-12 border border-border"
        >
          {/* Top Section */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12 pb-12 border-b border-border">
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">
                Showcasing Portfolio through a modern Portfolio Experience.
              </h3>
              {/* Social Icons */}
              <div className="flex items-center gap-4">
                <a href="https://www.instagram.com/x2mmdd/" className="text-muted-foreground hover:text-foreground transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="https://www.behance.net/mahmoudalaa148" className="text-muted-foreground hover:text-foreground transition-colors font-bold">
                  Bē
                </a>
              
              </div>
            </div>
            
            {/* Navigation Buttons */}
            <div className="flex flex-wrap gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/80 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="font-display font-semibold mb-4">{category}</h4>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">
              © 2025 Mahmoud Alaa. All rights reserved.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
