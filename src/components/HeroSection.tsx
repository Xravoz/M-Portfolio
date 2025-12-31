import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroMockup from "@/assets/hero-mockup.png";

const HeroSection = () => {
  const brands = ["boAt", "rhode", "Meta", "PUMA"];

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20">
      {/* Orange Glow Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/20 rounded-full blur-[150px] animate-glow-pulse" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6">
            What happens when{" "}
            <span className="gradient-text italic font-normal">design</span>{" "}
            meets{" "}
            <span className="gradient-text italic font-normal">storytelling</span>?
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Graphic Designer & Visual Storyteller crafting meaningful brand experiences
          </p>
        </motion.div>

        {/* Hero Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto max-w-5xl mb-12"
        >
          <div className="relative">
            {/* Glow effect behind the mockup */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent rounded-3xl blur-3xl transform scale-90" />
            <img
              src={heroMockup}
              alt="Portfolio Showcase"
              className="relative rounded-2xl shadow-2xl w-full"
            />
          </div>
        </motion.div>

        {/* CTA and Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mb-16"
        >
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            A space where ideas, visuals, and experiences come together to showcase meaningful creative work.
          </p>
          <a href="#contact" className="btn-primary">
            Get in Touch
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Trusted Brands */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="border-t border-border pt-10"
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <p className="text-sm text-muted-foreground">Trusted by Brands I've Helped Shape</p>
            <div className="flex items-center gap-10">
              {brands.map((brand, index) => (
                <motion.span
                  key={brand}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="text-xl font-display font-bold text-muted-foreground/60 hover:text-foreground transition-colors cursor-pointer"
                >
                  {brand}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
