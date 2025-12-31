import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import caseStudy1 from "@/assets/portfolio/case-study-1.jpg";
import caseStudy2 from "@/assets/portfolio/case-study-2.jpg";
import caseStudy3 from "@/assets/portfolio/case-study-3.jpg";
import caseStudy4 from "@/assets/portfolio/case-study-4.jpg";
import detail1 from "@/assets/portfolio/detail-1.jpg";
import detail2 from "@/assets/portfolio/detail-2.jpg";

const projects = [
  {
    id: "snap-studio",
    category: "Brand Identity",
    title: "Snap Studio",
    year: "2024",
    description: "Complete brand identity design for a premium photography studio, including logo, stationery, and brand guidelines.",
    challenge: "Create a sophisticated yet approachable visual identity that appeals to high-end clientele while remaining accessible.",
    solution: "Developed a minimalist design system with bold typography and refined color palette, emphasizing elegance and professionalism.",
    mainImage: caseStudy1,
    gallery: [caseStudy1, detail1],
    services: ["Logo Design", "Stationery", "Brand Guidelines", "Collateral"],
    results: ["40% increase in client inquiries", "Brand recognition improved by 65%"],
  },
  {
    id: "ela-de-pure",
    category: "Packaging Design",
    title: "Ela De Pure Co.",
    year: "2024",
    description: "Luxury skincare packaging design that reflects purity, elegance, and premium quality for an organic beauty brand.",
    challenge: "Design packaging that communicates luxury and sustainability while standing out in a crowded market.",
    solution: "Created a clean, minimalist aesthetic with gold accents on white, emphasizing the brand's commitment to purity and premium quality.",
    mainImage: caseStudy2,
    gallery: [caseStudy2, detail2],
    services: ["Packaging Design", "Label Design", "Box Design", "Brand Collateral"],
    results: ["Product line sold out in first month", "Featured in 3 design publications"],
  },
  {
    id: "nexus-digital",
    category: "Web & Digital Design",
    title: "Nexus Digital Agency",
    year: "2023",
    description: "Modern, responsive website and mobile app interface design for a cutting-edge digital marketing agency.",
    challenge: "Build a digital presence that showcases innovation while maintaining usability across all devices.",
    solution: "Designed a bold, dark-themed interface with dynamic animations and intuitive navigation that reflects the agency's forward-thinking approach.",
    mainImage: caseStudy3,
    gallery: [caseStudy3],
    services: ["Website Design", "UI/UX Design", "Mobile App Design", "Prototyping"],
    results: ["200% increase in time on site", "Lead generation up 85%"],
  },
  {
    id: "kinetic-coffee",
    category: "Brand Identity",
    title: "Kinetic Coffee Roasters",
    year: "2023",
    description: "Artisanal coffee brand identity and packaging design that tells the story of craft and quality.",
    challenge: "Create a brand that appeals to coffee connoisseurs while being approachable for everyday consumers.",
    solution: "Developed a warm, organic aesthetic with hand-drawn elements and kraft paper textures that evoke authenticity and craftsmanship.",
    mainImage: caseStudy4,
    gallery: [caseStudy4],
    services: ["Logo Design", "Packaging Design", "Menu Design", "Merchandise"],
    results: ["Brand launch exceeded sales targets by 150%", "Social media following grew 300%"],
  },
];

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <span className="section-label block mb-4">Portfolio</span>
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">
              Selected <span className="gradient-text">Works</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              A curated collection of projects that showcase creative solutions,
              strategic thinking, and visual storytelling across brand identity,
              packaging, and digital design.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-32">
            {projects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                className="group"
              >
                {/* Project Header */}
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <span className="text-primary text-sm font-medium">{project.category}</span>
                    <h2 className="font-display text-4xl md:text-5xl font-bold mt-2 mb-4">
                      {project.title}
                    </h2>
                    <p className="text-muted-foreground">{project.description}</p>
                  </div>
                  <div className="flex flex-col justify-end">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.services.map((service) => (
                        <span
                          key={service}
                          className="px-3 py-1 text-sm bg-secondary rounded-full text-muted-foreground"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                    <span className="text-muted-foreground text-sm">{project.year}</span>
                  </div>
                </div>

                {/* Main Image */}
                <div className="relative overflow-hidden rounded-2xl mb-8 group/image max-w-[1080px] mx-auto">
                  <motion.img
                    src={project.mainImage}
                    alt={project.title}
                    className="w-full h-[500px] md:h-[1080px] object-cover transition-transform duration-700 group-hover/image:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Challenge & Solution */}
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div className="bg-card rounded-2xl p-8 border border-border">
                    <h3 className="font-display text-xl font-semibold mb-4 text-primary">
                      The Challenge
                    </h3>
                    <p className="text-muted-foreground">{project.challenge}</p>
                  </div>
                  <div className="bg-card rounded-2xl p-8 border border-border">
                    <h3 className="font-display text-xl font-semibold mb-4 text-primary">
                      The Solution
                    </h3>
                    <p className="text-muted-foreground">{project.solution}</p>
                  </div>
                </div>

                {/* Image Gallery */}
                {project.gallery.length > 1 && (
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {project.gallery.map((image, imgIndex) => (
                      <motion.div
                        key={imgIndex}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: imgIndex * 0.1 }}
                        className="overflow-hidden rounded-xl"
                      >
                        <img
                          src={image}
                          alt={`${project.title} detail ${imgIndex + 1}`}
                          className="w-full h-64 md:h-80 object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* Results */}
                <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent rounded-2xl p-8 border border-primary/20">
                  <h3 className="font-display text-xl font-semibold mb-4">Results & Impact</h3>
                  <div className="flex flex-wrap gap-6">
                    {project.results.map((result, resultIndex) => (
                      <div key={resultIndex} className="flex items-center gap-2">
                        <ArrowUpRight className="w-5 h-5 text-primary" />
                        <span className="text-foreground">{result}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Divider */}
                {index < projects.length - 1 && (
                  <div className="mt-16 border-t border-border" />
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Have a project in mind?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Let's collaborate and create something extraordinary together.
            </p>
            <a href="/#contact" className="btn-primary">
              Start a Project
              <ArrowUpRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Portfolio;
