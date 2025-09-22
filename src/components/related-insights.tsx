"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function RelatedInsights() {
  const insights = [
    {
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "CASE STUDIES",
      date: "07/05/2025",
      title: "Align mine to mill's KPI's to increase mill's throughput",
      delay: 0
    },
    {
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "CASE STUDIES", 
      date: "07/05/2025",
      title: "Align mine to mill's KPI's to increase mill's throughput",
      delay: 0.1
    },
    {
      image: "https://images.unsplash.com/photo-1618172193622-ae2d025f4032?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "CASE STUDIES",
      date: "07/05/2025", 
      title: "Align mine to mill's KPIs to increase mill's throughput",
      delay: 0.2
    }
  ];

  return (
    <section className="relative py-20 bg-white dark:bg-neutral-950">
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
            Related Insights
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Button className="group bg-[#4ade80] hover:bg-[#22c55e] text-white px-8 py-4 text-lg font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5">
              View All Insights
              <ArrowRight className="ml-3 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>

        {/* Insights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {insights.map((insight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.8, 
                ease: [0.25, 0.1, 0.25, 1], 
                delay: insight.delay 
              }}
              viewport={{ once: true }}
            >
              <Card className="bg-white dark:bg-neutral-800 border-none shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition-shadow duration-300 group cursor-pointer">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={insight.image}
                    alt={insight.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <CardContent className="p-6">
                  {/* Category and Date */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ 
                      duration: 0.5, 
                      ease: [0.25, 0.1, 0.25, 1], 
                      delay: insight.delay + 0.2 
                    }}
                    viewport={{ once: true }}
                    className="flex items-center justify-between mb-4"
                  >
                    <span className="text-sm font-semibold text-[#4ade80] tracking-wider">
                      {insight.category}
                    </span>
                    <span className="text-sm text-neutral-500 dark:text-neutral-400">
                      {insight.date}
                    </span>
                  </motion.div>

                  {/* Title */}
                  <motion.h3
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ 
                      duration: 0.5, 
                      ease: [0.25, 0.1, 0.25, 1], 
                      delay: insight.delay + 0.3 
                    }}
                    viewport={{ once: true }}
                    className="text-lg sm:text-xl font-semibold text-neutral-900 dark:text-white leading-tight group-hover:text-[#4ade80] transition-colors duration-200"
                  >
                    {insight.title}
                  </motion.h3>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}