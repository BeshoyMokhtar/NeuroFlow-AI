"use client";

import { Workflow, LayoutDashboard, FileText } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Workflow,
    title: "AI Workflow Orchestration",
    description: "Design, automate, and scale complex workflows with intelligent AI orchestration. Seamlessly integrate your stack and eliminate operational bottlenecks at enterprise scale.",
  },
  {
    icon: LayoutDashboard,
    title: "Real-Time Intelligence Dashboard",
    description: "Gain actionable insights with AI-powered analytics. Monitor performance, detect inefficiencies, and make data-driven decisions with precision and speed.",
  },
  {
    icon: FileText,
    title: "Autonomous Documentation Engine",
    description: "Transform your codebase into production-ready documentation instantly. Generate structured, accurate, and continuously updated docs without manual effort.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-50" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Animation */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            Features
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground text-balance mb-4">
            Everything you need to ship faster
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground text-balance">
            Powerful AI-driven tools designed to supercharge your development workflow and help you build better products.
          </p>
        </motion.div>

        {/* Grid Animation */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="group relative glass-card rounded-2xl p-8 transition-all duration-300 hover:border-primary/30"
            >
              <div className="relative mb-6">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 neon-icon group-hover:scale-110 transition-all duration-300">
                  <feature.icon className="h-7 w-7 text-primary" />
                </div>
                <div className="absolute inset-0 h-14 w-14 rounded-xl bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
              <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}