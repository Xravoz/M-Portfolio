import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import profilePortrait from "@/assets/profile-portrait.png";

const AboutSection = () => {
  return (
    <section id="about" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* About Card with Profile Image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden mb-24"
        >
          <div className="grid md:grid-cols-2 gap-0">
            {/* Image Side */}
            <div className="relative h-80 md:h-auto">
              <img
                src={profilePortrait}
                alt="Mahmoud Alaa"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-background md:to-card" />
              
              {/* Overlay Text */}
              <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12">
                <span className="section-label">Graphic Designer & Visual Storyteller</span>
                <h3 className="font-display text-5xl md:text-7xl font-bold mt-2">About</h3>
              </div>
            </div>
            
            {/* Content Side */}
            <div className="bg-card p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center justify-between mb-6">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                  <span className="font-display font-bold text-primary-foreground">M</span>
                </div>
                <a href="#contact" className="btn-primary text-sm">
                  Get in Touch
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
              
              <h4 className="font-display text-xl font-semibold mb-4">
                The Person Behind the Work.
              </h4>
              <p className="text-muted-foreground text-sm">
                A creative head who captures stories in the quiet details, turning everyday moments into timeless frames.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Philosophy Section */}
        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">Who I Am</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-4">
              Design with Purpose and Personality
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <div>
              <h4 className="font-display text-lg font-semibold mb-2">
                Shaping meaningful brands through strategy, creativity, and collaboration.
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                I'm a multidisciplinary creative head working across branding, packaging design, photography, 
                film, and creative direction. I shape visual identities and stories by capturing the quiet 
                details that often go unnoticed, turning everyday moments and ideas into meaningful, timeless 
                experiences.
              </p>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              With a strong foundation in product and design thinking, I focus on creating clean, intuitive, and 
              purpose-driven experiences. Whether it's a brand, a product, or a frame, my approach blends 
              strategy with emotion—building visuals that not only look great but solve real-world problems and 
              connect deeply with people.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
