"use client";

import { 
  Activity, 
  TrendingUp, 
  Users, 
  Zap, 
  MoreHorizontal, 
  ArrowUpRight, 
  CheckCircle2, 
  Clock 
} from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export function DashboardPreview() {
  return (
    <section id="solutions" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 radial-gradient opacity-40" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            Dashboard Preview
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground text-balance mb-4">
            A command center for your AI workflows
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground text-balance">
            Monitor, manage, and optimize all your automated processes from one beautiful interface.
          </p>
        </motion.div>

        {/* Dashboard Preview Container with Scale animation */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          {/* Glow effect behind dashboard */}
          <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-3xl" />
          
          {/* Main Dashboard Container */}
          <div className="relative glass rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 animate-pulse-glow">
            {/* Dashboard Header */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-border/50">
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-primary animate-pulse" />
                <span className="font-serif text-lg font-semibold text-foreground">NeuroFlow Dashboard</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Last updated: 2 min ago</span>
                <MoreHorizontal className="h-5 w-5 text-muted-foreground" />
              </div>
            </div>

            {/* Stats Grid with Staggered children */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {[
                { icon: Activity, label: "Active Workflows", value: "124", change: "+12%" },
                { icon: TrendingUp, label: "Tasks Completed", value: "8,492", change: "+24%" },
                { icon: Users, label: "Team Members", value: "18", change: "+3" },
                { icon: Zap, label: "AI Credits Used", value: "2.4M", change: "-8%" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.5 }}
                  className="glass-card rounded-xl p-4 group hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <stat.icon className="h-5 w-5 text-primary" />
                    <span className="text-xs text-primary flex items-center gap-1">
                      {stat.change}
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                  <div className="font-serif text-2xl font-bold text-foreground mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Workflow Activity Chart */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="lg:col-span-2 glass-card rounded-xl p-4"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground">Workflow Activity</h3>
                  <span className="text-xs text-muted-foreground">Last 7 days</span>
                </div>
                <div className="h-48 relative">
                  <div className="absolute inset-0 flex items-end justify-between gap-2 px-2">
                    {[65, 45, 80, 55, 90, 70, 85].map((height, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${height}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 1 + (i * 0.1) }}
                        className="flex-1 bg-gradient-to-t from-primary/60 to-primary/20 rounded-t-sm hover:from-primary/80 hover:to-primary/40"
                      />
                    ))}
                  </div>
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                    {[0, 1, 2, 3].map((i) => (
                      <div key={i} className="border-t border-border/30" />
                    ))}
                  </div>
                </div>
                <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(day => <span key={day}>{day}</span>)}
                </div>
              </motion.div>

              {/* Recent Tasks List */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="glass-card rounded-xl p-4"
              >
                <h3 className="font-semibold text-foreground mb-4">Recent Tasks</h3>
                <div className="space-y-3">
                  {[
                    { task: "Generate API docs", status: "completed", time: "2m ago" },
                    { task: "Sync GitHub repos", status: "completed", time: "15m ago" },
                    { task: "Process webhooks", status: "running", time: "In progress" },
                    { task: "Update changelog", status: "pending", time: "Queued" },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/30 transition-colors"
                    >
                      {item.status === "completed" ? (
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                      ) : item.status === "running" ? (
                        <div className="h-4 w-4 rounded-full border-2 border-primary border-t-transparent animate-spin shrink-0" />
                      ) : (
                        <Clock className="h-4 w-4 text-muted-foreground shrink-0" />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-foreground truncate">{item.task}</div>
                        <div className="text-xs text-muted-foreground">{item.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Decorative Background Elements */}
          <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
        </motion.div>
      </div>
    </section>
  );
}