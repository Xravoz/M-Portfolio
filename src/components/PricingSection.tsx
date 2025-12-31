import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";

const PricingSection = () => {
  const plans = [
    {
      name: "Starter",
      price: "$1990",
      description: "Perfect for early-stage start ups.",
      features: ["Logo", "Color Palette", "Basic Brand Guide"],
      highlighted: false,
    },
    {
      name: "Pro Plan",
      price: "$2990",
      description: "Ideal for businesses ready to scale.",
      features: ["Full Visual Identity", "Brand Strategy", "Brand Guide"],
      highlighted: true,
      badge: "Popular",
    },
    {
      name: "Enterprise Plan",
      price: "$4990",
      description: "Complete branding solution.",
      features: ["Brand Strategy", "Brand Identity", "Packaging and Website"],
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label">Pricing</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-4">
            Simple Packages for Every Stage
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Worked as a Brand Identity Designer at Snap Studio, crafting cohesive and impactful visual identities.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative rounded-3xl p-8 ${
                plan.highlighted
                  ? "bg-gradient-to-b from-primary/90 to-primary/70 text-primary-foreground"
                  : "bg-card border border-border"
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <span className="absolute top-6 right-6 text-xs font-medium bg-primary-foreground/20 text-primary-foreground px-3 py-1 rounded-full">
                  {plan.badge}
                </span>
              )}

              {/* Plan Name */}
              <h3
                className={`font-display text-xl font-semibold ${
                  plan.highlighted ? "text-primary-foreground" : "text-foreground"
                }`}
              >
                {plan.name}
              </h3>

              {/* Price */}
              <div className="mt-4 mb-4">
                <span className="font-display text-5xl font-bold">{plan.price}</span>
                <span
                  className={`text-sm ml-1 ${
                    plan.highlighted ? "text-primary-foreground/80" : "text-muted-foreground"
                  }`}
                >
                  /month
                </span>
              </div>

              {/* Description */}
              <p
                className={`text-sm mb-6 ${
                  plan.highlighted ? "text-primary-foreground/80" : "text-muted-foreground"
                }`}
              >
                {plan.description}
              </p>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <Check
                      className={`w-4 h-4 ${
                        plan.highlighted ? "text-primary-foreground" : "text-primary"
                      }`}
                    />
                    <span
                      className={
                        plan.highlighted ? "text-primary-foreground" : "text-foreground"
                      }
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                className={`w-full py-3 px-6 rounded-full font-medium text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
                  plan.highlighted
                    ? "bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                    : "border border-border hover:border-primary hover:bg-primary/10"
                }`}
              >
                Get in Touch
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
