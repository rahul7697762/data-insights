'use client';
import { motion } from 'framer-motion';
import { Brain, Zap, Server, Shield } from 'lucide-react';

const features = [
  {
    title: "AI-Powered Insights",
    description: "Real-time dataset analysis utilizing Google Gemini 1.5 Pro to find correlations immediately.",
    icon: Brain,
    colSpan: "col-span-1 md:col-span-2",
  },
  {
    title: "Zero CLS",
    description: "Hyper-optimized layouts that load structural skeletons to prevent layout shift.",
    icon: Zap,
    colSpan: "col-span-1",
  },
  {
    title: "100k+ Rows Matrix",
    description: "TanStack Virtual virtualization allows massive datasets without browser lag.",
    icon: Server,
    colSpan: "col-span-1",
  },
  {
    title: "Multi-Tenant RLS",
    description: "Hardened security per department ensuring compartmentalized access to data.",
    icon: Shield,
    colSpan: "col-span-1 md:col-span-2",
  }
];

export function BentoGrid() {
  return (
    <section id="features" className="py-24 px-4 bg-black relative">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">Enterprise Architecture.</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Built from the ground up for massive horizontal scale and security.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={idx}
                className={`p-8 rounded-3xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group relative overflow-hidden ${feature.colSpan}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="mb-6 p-4 bg-black/50 rounded-2xl w-fit border border-white/10">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 mt-auto">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
}
