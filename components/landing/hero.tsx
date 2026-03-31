"use client";

import { memo, useCallback, useMemo, useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

// Animation Variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

// Static data for stats
const STATS = [
  { value: "10K+", label: "Developers" },
  { value: "2M+", label: "Workflows" },
  { value: "99.9%", label: "Uptime" },
  { value: "50ms", label: "Avg Response" },
] as const;

const StatItem = memo(({ stat }: { stat: typeof STATS[number] }) => (
  <div className="text-center">
    <div className="font-serif text-2xl sm:text-3xl font-bold text-primary neon-text">
      {stat.value}
    </div>
    <div className="text-sm text-muted-foreground mt-1">
      {stat.label}
    </div>
  </div>
));

StatItem.displayName = "StatItem";

const BackgroundEffects = memo(() => {
  const [shouldAnimate, setShouldAnimate] = useState(false);
  useEffect(() => {
    const timer = requestAnimationFrame(() => setShouldAnimate(true));
    return () => cancelAnimationFrame(timer);
  }, []);

  return (
    <>
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute inset-0 radial-gradient" />
      {shouldAnimate && (
        <>
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/3 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        </>
      )}
    </>
  );
});

BackgroundEffects.displayName = "BackgroundEffects";

export const Hero = memo(function Hero() {
  const handleGetStarted = useCallback(() => console.log("Get started clicked"), []);
  const handleViewDemo = useCallback(() => console.log("View demo clicked"), []);

  const gradientText = useMemo(() => (
    <span className="gradient-text animate-gradient">Automate Smarter.</span>
  ), []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      <BackgroundEffects />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        
        {/* 1. Badge Animation */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          <span className="text-sm font-medium text-muted-foreground">
            Now with GPT-5 Integration
          </span>
        </motion.div>

        {/* 2. Heading Animation */}
        <motion.h1 
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance mb-6"
        >
          <span className="text-foreground">Build Faster.</span>
          <br />
          {gradientText}
          <br />
          <span className="text-foreground">Ship with AI.</span>
        </motion.h1>

        {/* 3. Subheadline Animation */}
        <motion.p 
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mx-auto max-w-2xl text-lg sm:text-xl text-muted-foreground text-balance mb-10"
        >
          NeuroFlow AI helps developers automate workflows and generate documentation with intelligent tools.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative mx-auto mb-10 w-full max-w-4xl aspect-video overflow-hidden rounded-2xl border border-border/40 shadow-2xl"
        >
          <Image
            src="/profile-pic.webp"
            alt="NeuroFlow AI dashboard and workflow automation preview"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 896px"
            className="object-cover"
          />
        </motion.div>

        {/* 4. Buttons Animation */}
        <motion.div 
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8, delay: 0.65 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button 
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 neon-glow-strong hover:scale-105 transition-all duration-300 font-semibold text-base px-8 h-12 group"
            onClick={handleGetStarted}
          >
            Get Started Free
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>

          <Button 
            size="lg" 
            variant="outline" 
            className="border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary/50 font-semibold text-base px-8 h-12 group"
            onClick={handleViewDemo}
          >
            <Play className="mr-2 h-4 w-4 text-primary" />
            View Demo
          </Button>
        </motion.div>

        {/* 5. Stats Animation */}
        <motion.div 
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto"
        >
          {STATS.map((stat) => (
            <StatItem key={stat.label} stat={stat} />
          ))}
        </motion.div>
      </div>
    </section>
  );
});