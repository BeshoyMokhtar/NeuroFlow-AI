"use client";

import { Check, Shield, Zap, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const tiers = [
  { key: "free", name: "Free", price: "$0", period: "forever", description: "Get started with core AI workflows.", icon: Zap, cta: "Start Free", ctaVariant: "outline" as const, items: ["Up to 3 active workflows", "Basic doc generation", "Community support", "Public integrations catalog"] },
  { key: "pro", name: "Pro", price: "$29", period: "/mo", description: "For builders shipping weekly with AI.", icon: UserRound, cta: "Go Pro", ctaVariant: "default" as const, items: ["Unlimited workflows", "Advanced documentation templates", "Priority support", "API access + usage analytics"], featured: true },
  { key: "enterprise", name: "Enterprise", price: "Custom", period: "", description: "Security, scale, and tailored onboarding.", icon: Shield, cta: "Contact Sales", ctaVariant: "outline" as const, items: ["SSO (SAML) and role-based access", "Dedicated onboarding specialist", "Custom SLAs + monitoring", "On-prem / private deployment options"] },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

export function Pricing() {
  return (
    <section id="pricing" className="relative bg-slate-950 py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center justify-center text-sm font-semibold tracking-wider uppercase text-emerald-500">
            Pricing
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-50 text-balance mt-4">
            Plans that scale with your workflow
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-300 text-balance mt-4">
            Start free. Upgrade when you need more automation, collaboration, and control.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {tiers.map((tier, idx) => {
            const Icon = tier.icon;
            const featured = Boolean(tier.featured);

            return (
              <motion.div
                key={tier.key}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }} // حركة خفيفة للفوق عند الوقوف بالماوس
                className={`rounded-2xl border bg-slate-900 p-7 transition-shadow duration-300 ${
                  featured ? "border-emerald-500/50 shadow-[0_0_40px_-10px_rgba(16,185,129,0.2)] ring-1 ring-emerald-500/40" : "border-slate-800 hover:border-emerald-500/30"
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border bg-emerald-500/10 border-emerald-500/20 ${featured ? "shadow-[0_0_20px_rgba(16,185,129,0.25)]" : ""}`}>
                      <Icon className="h-5 w-5 text-emerald-500" />
                    </div>
                    <span className="font-serif text-xl font-semibold text-slate-50">{tier.name}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex items-end gap-2">
                    <div className="font-serif text-4xl font-bold text-slate-50 leading-none">{tier.price}</div>
                    {tier.period && <div className="pb-1 text-sm text-slate-400">{tier.period}</div>}
                  </div>
                </div>

                <Button
                  variant={tier.ctaVariant}
                  className={`w-full border ${featured ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400" : "bg-slate-900 border-slate-800 text-emerald-500 hover:bg-emerald-500/10 shadow-none"}`}
                >
                  {tier.cta}
                </Button>

                <div className="my-6 h-px bg-slate-800" />

                <ul className="space-y-3">
                  {tier.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/10 border border-slate-800">
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                      </span>
                      <span className="text-sm text-slate-200">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}