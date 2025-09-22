"use client";

import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Lightbulb, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function WhyUnisonMining() {
  const features = [
    {
      icon: TrendingUp,
      title: "We focus on long-term impact and behavior change",
      description: "Our process brings a change not only in cost savings and production volumes, but a change in the culture, behavior and satisfaction of your team. Our teams are in the field daily to coach and train our clients' teams on new behaviors, which helps to sustain process changes long after the project's closeout.",
      delay: 0
    },
    {
      icon: Lightbulb,
      title: "We analyze data to improve processes",
      description: "With real life experience in mine planning, operations, maintenance, processing, and leadership, our experts understand both the daily and long-term challenges of operations on-site. They work to analyze your site's performance data, identify the correct indicators to track over time, and formulate a plan of action for change.",
      delay: 0.1
    },
    {
      icon: BarChart3,
      title: "We instill a culture of continuous improvement",
      description: "We adopt a holistic approach that melds our knowledge with your team's expertise to build a culture of change. This is a collaborative and continuous process of improvement, which involves reviewing your existing data and technology to optimize your operations for maximum profitability.",
      delay: 0.2
    }
  ];

  return (
    <section className="relative py-20 bg-neutral-50 dark:bg-neutral-900">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-16">
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-neutral-900 dark:text-white leading-tight mb-8 lg:mb-0"
          >
            Why Unison Mining
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Button className="group bg-[#4ade80] hover:bg-[#22c55e] text-white px-8 py-4 text-lg font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5">
              Discover Our Services
              <ArrowRight className="ml-3 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.8, 
                ease: [0.25, 0.1, 0.25, 1], 
                delay: feature.delay 
              }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {/* Icon */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  ease: [0.25, 0.1, 0.25, 1], 
                  delay: feature.delay + 0.2 
                }}
                viewport={{ once: true }}
                className="w-20 h-20 rounded-full border-2 border-[#4ade80] flex items-center justify-center bg-white dark:bg-neutral-800 shadow-sm"
              >
                <feature.icon className="w-8 h-8 text-[#4ade80]" />
              </motion.div>

              {/* Title */}
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.6, 
                  ease: [0.25, 0.1, 0.25, 1], 
                  delay: feature.delay + 0.3 
                }}
                viewport={{ once: true }}
                className="text-xl sm:text-2xl font-semibold text-[#4ade80] leading-tight"
              >
                {feature.title}
              </motion.h3>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.6, 
                  ease: [0.25, 0.1, 0.25, 1], 
                  delay: feature.delay + 0.4 
                }}
                viewport={{ once: true }}
                className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed"
              >
                {feature.description}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}