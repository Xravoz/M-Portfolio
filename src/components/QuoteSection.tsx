import { motion } from "framer-motion";
import quoteBg from "@/assets/quote-bg.jpg";

const QuoteSection = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={quoteBg}
          alt=""
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50" />
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-5xl mx-auto px-6 text-center"
      >
        <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
          A great designer never follows the trend.
        </h2>
        
        {/* Logo Icon */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12"
        >
          <div className="w-12 h-12 mx-auto rounded-full border-2 border-foreground/20 flex items-center justify-center">
            <span className="font-display font-bold text-lg">M</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default QuoteSection;
