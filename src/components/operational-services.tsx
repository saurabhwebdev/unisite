"use client";

import { motion } from "framer-motion";
import { ArrowRight, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function OperationalServices() {
  const services = [
    {
      title: "Operational Readiness",
      description: "In a mine's development stages, our work includes feasibility studies, developing a strong master schedule strategy, and life of mine planning, setting the tone for operational excellence in later mining stages by mitigating risks and integrating systems as early as possible.",
      delay: 0.1
    },
    {
      title: "Operational Excellence", 
      description: "At the mine pit, we assist our clients on the ground in the process of pit design for roads, ramps, and drainage, or optimizing stockpiling, dilution control points, and direct feed blending. At the processing plant, we work to maximize the yield and recovery of minerals including gold, silver, platinum, copper, diamonds, bauxite or coal.",
      delay: 0.2
    }
  ];

  return (
    <section className="relative py-20 bg-[#1f4d3d] dark:bg-[#1a3d2e] overflow-hidden">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          
          {/* Image Card (1/3 cut off on left) */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: -80 }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true }}
            className="relative transform -translate-x-20"
          >
            <Card className="bg-white dark:bg-neutral-800 border-none shadow-xl rounded-3xl overflow-hidden h-full relative">
              {/* Mining Site Image - fills entire card */}
              <img 
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Mining excavation site with heavy machinery"
                className="absolute inset-0 w-full h-full object-cover"
              />
              
              {/* Overlay for better contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-3xl"></div>
            </Card>
          </motion.div>

          {/* Service Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.8, 
              ease: [0.25, 0.1, 0.25, 1], 
              delay: services[0].delay 
            }}
            viewport={{ once: true }}
          >
            <Card className="bg-white dark:bg-neutral-800 border-none shadow-xl rounded-3xl hover:shadow-2xl transition-shadow duration-300 h-full">
              <CardContent className="p-8 h-full flex flex-col">
                {/* Icon */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    duration: 0.6, 
                    ease: [0.25, 0.1, 0.25, 1], 
                    delay: services[0].delay + 0.2 
                  }}
                  viewport={{ once: true }}
                  className="w-16 h-16 rounded-xl bg-[#4ade80]/10 flex items-center justify-center mb-6"
                >
                  <DollarSign className="w-8 h-8 text-[#4ade80]" />
                </motion.div>

                {/* Title */}
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.6, 
                    ease: [0.25, 0.1, 0.25, 1], 
                    delay: services[0].delay + 0.3 
                  }}
                  viewport={{ once: true }}
                  className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-4"
                >
                  {services[0].title}
                </motion.h3>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.6, 
                    ease: [0.25, 0.1, 0.25, 1], 
                    delay: services[0].delay + 0.4 
                  }}
                  viewport={{ once: true }}
                  className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6 flex-grow"
                >
                  {services[0].description}
                </motion.p>

                {/* CTA Link */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.6, 
                    ease: [0.25, 0.1, 0.25, 1], 
                    delay: services[0].delay + 0.5 
                  }}
                  viewport={{ once: true }}
                >
                  <Button 
                    variant="ghost" 
                    className="group text-[#4ade80] hover:text-[#22c55e] p-0 text-lg font-semibold h-auto hover:bg-transparent"
                  >
                    View Our Services
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Service Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.8, 
              ease: [0.25, 0.1, 0.25, 1], 
              delay: services[1].delay 
            }}
            viewport={{ once: true }}
          >
            <Card className="bg-white dark:bg-neutral-800 border-none shadow-xl rounded-3xl hover:shadow-2xl transition-shadow duration-300 h-full">
              <CardContent className="p-8 h-full flex flex-col">
                {/* Icon */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    duration: 0.6, 
                    ease: [0.25, 0.1, 0.25, 1], 
                    delay: services[1].delay + 0.2 
                  }}
                  viewport={{ once: true }}
                  className="w-16 h-16 rounded-xl bg-[#4ade80]/10 flex items-center justify-center mb-6"
                >
                  <DollarSign className="w-8 h-8 text-[#4ade80]" />
                </motion.div>

                {/* Title */}
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.6, 
                    ease: [0.25, 0.1, 0.25, 1], 
                    delay: services[1].delay + 0.3 
                  }}
                  viewport={{ once: true }}
                  className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-4"
                >
                  {services[1].title}
                </motion.h3>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.6, 
                    ease: [0.25, 0.1, 0.25, 1], 
                    delay: services[1].delay + 0.4 
                  }}
                  viewport={{ once: true }}
                  className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6 flex-grow"
                >
                  {services[1].description}
                </motion.p>

                {/* CTA Link */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.6, 
                    ease: [0.25, 0.1, 0.25, 1], 
                    delay: services[1].delay + 0.5 
                  }}
                  viewport={{ once: true }}
                >
                  <Button 
                    variant="ghost" 
                    className="group text-[#4ade80] hover:text-[#22c55e] p-0 text-lg font-semibold h-auto hover:bg-transparent"
                  >
                    View Our Services
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}