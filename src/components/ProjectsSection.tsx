import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const ProjectsSection = () => {
  const projects = [
    {
      category: "Brand Identity Design",
      title: "Snap Studio",
      description:
        "Worked as a Brand Identity Designer at Snap Studio, crafting cohesive and impactful visual identities.",
    },
    {
      category: "Packaging Design",
      title: "Ela De Pure Co.",
      description:
        "Designed packaging for Ela De Pure Co, creating a clean and refined visual identity.",
    },
    {
      category: "Photo & Film",
      title: "GoPro Digital Studio",
      description:
        "Created a cinematic ad film for GoPro Digital Studio, focusing on high-impact visual storytelling.",
    },
  ];

  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">Recent Work</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-4">
              Latest Projects & Collaborations
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center"
          >
            <p className="text-muted-foreground">
              A look at what I've been working on lately— designs, stories, and creative partnerships.
            </p>
          </motion.div>
        </div>

        {/* Project Cards */}
        <div className="space-y-4">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-card rounded-2xl p-6 md:p-8 border border-border hover:border-primary/50 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <span className="text-primary text-sm font-medium">
                      {project.category}
                    </span>
                    <h3 className="font-display text-2xl font-bold mt-2 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm max-w-xl">
                      {project.description}
                    </p>
                  </div>
                  <Link to="/portfolio" className="btn-outline whitespace-nowrap">
                    View work
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Portfolio Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Link to="/portfolio" className="btn-primary">
            View Full Portfolio
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
