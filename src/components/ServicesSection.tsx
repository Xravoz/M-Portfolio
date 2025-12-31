import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import serviceBranding from "@/assets/service-branding.jpg";
import servicePackaging from "@/assets/service-packaging.jpg";
import serviceWeb from "@/assets/service-web.jpg";

const ServicesSection = () => {
  const services = [
    {
      title: "Brand Identity Design",
      image: serviceBranding,
    },
    {
      title: "Packaging Design",
      image: servicePackaging,
    },
    {
      title: "Web & Digital Design",
      image: serviceWeb,
    },
  ];

  return (
    <section id="services" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">Services</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-4">
              What I Can Help You With
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col justify-center"
          >
            <p className="text-lg text-foreground font-medium mb-2">
              From strategy to visuals, I offer tailored services to help your brand grow with clarity and impact.
            </p>
            <p className="text-muted-foreground mb-4">
              I help turn ideas into clear, compelling visual stories.
            </p>
            <a href="#contact" className="btn-primary w-fit">
              Get in Touch
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative rounded-2xl overflow-hidden bg-card hover-lift">
                {/* Orange top border */}
                <div className="h-1 bg-primary w-full" />
                
                {/* Image */}
                <div className="p-4">
                  <div className="aspect-square rounded-xl overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                
                {/* Title */}
                <div className="px-4 pb-2 text-center">
                  <h3 className="font-display text-xl font-semibold">{service.title}</h3>
                </div>
                
                {/* CTA Button */}
                <div className="p-4 pt-2">
                  <button className="w-full py-3 px-6 rounded-full bg-primary text-primary-foreground font-medium text-sm transition-all duration-300 hover:shadow-lg hover:shadow-primary/30">
                    Get to know the details →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
