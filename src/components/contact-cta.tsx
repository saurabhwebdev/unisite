"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ContactCTA() {
  return (
    <section className="relative py-20 bg-neutral-100 dark:bg-neutral-900">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          
          {/* Main Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-neutral-900 dark:text-white leading-tight max-w-4xl mx-auto"
          >
            Identify opportunities across
            <span className="block">the full value chain.</span>
          </motion.h2>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Button className="group bg-[#4ade80] hover:bg-[#22c55e] text-white px-10 py-5 text-xl font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-1 active:translate-y-0">
              Contact Unison
              <ArrowRight className="ml-3 h-6 w-6 transition-transform duration-200 group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}