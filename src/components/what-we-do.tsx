"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function WhatWeDo() {
  return (
    <section className="relative py-16 bg-white dark:bg-neutral-950">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              viewport={{ once: true }}
              className="text-4xl sm:text-6xl lg:text-7xl font-semibold text-neutral-900 dark:text-white tracking-tight leading-tight"
            >
              What We Do
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
              viewport={{ once: true }}
              className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-300 leading-relaxed"
            >
              Our mining experts have spent years in the field and understand the day-to-day 
              complexities at the mine site. Our expertise spans the complete mining value chain, 
              and we collaborate with your team to solve challenges within your mining operations 
              and with your critical vendors. While change management and operational excellence 
              is the core of what we offer, we also work to optimize the utilization of your existing 
              technology and systems to improve costs and productivity. Our end goal isn't just a 
              plan or strategy. We work shoulder to shoulder with your team execute and sustain 
              change for the long haul with the right tools, methodologies and behavior training.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Button 
                variant="ghost" 
                className="group text-[#9BE775] hover:text-[#8fe066] p-0 text-lg font-medium h-auto"
              >
                Learn More
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Column - Testimonial Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <Card className="border-none shadow-lg" style={{backgroundColor: '#e5e2e2'}}>
              <CardContent className="p-8 space-y-6">
                {/* Stars */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
                  viewport={{ once: true }}
                  className="flex space-x-1"
                >
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ 
                        duration: 0.4, 
                        ease: [0.25, 0.1, 0.25, 1], 
                        delay: 0.3 + i * 0.1 
                      }}
                      viewport={{ once: true }}
                    >
                      <Star className="h-8 w-8 fill-[#9BE775] text-[#9BE775]" />
                    </motion.div>
                  ))}
                </motion.div>

                {/* Testimonial Quote */}
                <motion.blockquote
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
                  viewport={{ once: true }}
                  className="text-xl sm:text-2xl text-neutral-700 dark:text-neutral-300 font-medium leading-relaxed"
                >
                  "Unison Mining's strong commitment and remarkable capabilities have helped our 
                  mine attain improved operational performance. Their continued involvement will ensure the sustainability 
                  of these achievements."
                </motion.blockquote>

                {/* Attribution */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.4 }}
                  viewport={{ once: true }}
                  className="text-neutral-500 dark:text-neutral-400"
                >
                  <p className="text-base font-medium">- President & CEO, copper mine</p>
                  <p className="text-sm">(client of Unison Mining)</p>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}