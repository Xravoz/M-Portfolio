import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import process1 from "@/assets/process-1.jpg";
import process2 from "@/assets/process-2.jpg";
import process3 from "@/assets/process-3.jpg";
import process4 from "@/assets/process-4.jpg";

const ProcessSection = () => {
  const processes = [
    { id: "01", title: "Strategy & Planning", image: process1 },
    { id: "02", title: "Design & Development", image: process2 },
    { id: "03", title: "Launch & Growth", image: process3 },
    { id: "04", title: "Ongoing Support", image: process4 },
  ];

  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label">Behind the Designs</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-4">
            Curious What Else I've Created?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Explore more brand identities, packaging, and digital design work in my extended portfolio.
          </p>
          <button className="btn-outline">
            See more projects
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 text-primary-foreground" />
            </div>
          </button>
        </motion.div>

        {/* 3D Card Gallery */}
        <div className="relative">
          <div className="flex justify-center items-end gap-4 py-12" style={{ perspective: "1200px" }}>
            {processes.map((process, index) => (
              <motion.div
                key={process.id}
                initial={{ opacity: 0, rotateY: 15, y: 50 }}
                whileInView={{ opacity: 1, rotateY: (index - 1.5) * 8, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ 
                  rotateY: 0, 
                  scale: 1.05, 
                  z: 50,
                  transition: { duration: 0.3 } 
                }}
                className="relative group cursor-pointer"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="w-40 md:w-52 h-64 md:h-80 rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src={process.image}
                    alt={process.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Process Labels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex justify-center gap-8 md:gap-16 mt-8"
          >
            {processes.map((process) => (
              <div key={process.id} className="text-center">
                <span className="text-primary font-display font-bold text-lg">#{process.id}</span>
                <p className="text-sm text-muted-foreground mt-1">{process.title}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
