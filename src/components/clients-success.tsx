"use client";

import { motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function AnimatedPercentage({ value, suffix = "%", duration = 2000 }: { value: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isInView) {
          setIsInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [isInView]);

  useEffect(() => {
    let animationFrame: number;
    
    if (isInView) {
      const startTime = Date.now();
      const startValue = 0;
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Apple-like easing function
        const easeOutCubic = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.round(startValue + (value - startValue) * easeOutCubic);
        
        setCount(currentValue);
        
        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        }
      };
      
      animate();
    }
    
    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isInView, value, duration]);

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      transition={{
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1]
      }}
      className="text-6xl sm:text-7xl lg:text-8xl font-bold text-[#4ade80]"
    >
      {count}{suffix}
    </motion.span>
  );
}

export function ClientsSuccess() {
  const caseStudies = [
    {
      percentage: 134,
      title: "increase in crusher planned maintenance",
      description: "Our team worked with a copper mine to standardize maintenance processes at their plant, performing root cause analysis on existing issues, then introducing enhanced operational KPIs visualized for continuous performance management and improvement.",
      delay: 0
    },
    {
      percentage: 84,
      title: "increase in equipment availability",
      description: "A gold mine was experiencing lost time due to delays and standbys in its mine-to-mill process. By installing specific routines and meetings to address drill area availability issues, delays were curbed and an additional 310 hours for drilling was freed up over just 3 months – setting up the company's mine-to-mill process for success",
      delay: 0.2
    },
    {
      percentage: 15,
      title: "reduction in haulage cycle times",
      description: "A base metals mine was experiencing issues with fleet utilization due to road conditions and haulage bottlenecks. By assessing tracking variability and improving maintenance compliance, Unison improved cycle times and fleet performance.",
      delay: 0.4
    }
  ];

  return (
    <section className="relative py-16 bg-white dark:bg-neutral-950">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true }}
          className="text-4xl sm:text-6xl lg:text-7xl font-semibold text-neutral-900 dark:text-white tracking-tight leading-tight mb-16"
        >
          Our Clients' Success
        </motion.h2>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.8, 
                ease: [0.25, 0.1, 0.25, 1], 
                delay: study.delay 
              }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Vertical Divider (hidden on mobile, shown on lg+) */}
              {index < caseStudies.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-px bg-neutral-300 dark:bg-neutral-700" />
              )}

              <div className="pr-0 lg:pr-8 space-y-6">
                {/* Animated Percentage */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    duration: 0.6, 
                    ease: [0.25, 0.1, 0.25, 1], 
                    delay: study.delay + 0.2 
                  }}
                  viewport={{ once: true }}
                  className="mb-4"
                >
                  <AnimatedPercentage value={study.percentage} duration={2000 + index * 200} />
                </motion.div>

                {/* Title */}
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.6, 
                    ease: [0.25, 0.1, 0.25, 1], 
                    delay: study.delay + 0.3 
                  }}
                  viewport={{ once: true }}
                  className="text-lg sm:text-xl font-medium text-[#4ade80] leading-tight"
                >
                  {study.title}
                </motion.h3>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.6, 
                    ease: [0.25, 0.1, 0.25, 1], 
                    delay: study.delay + 0.4 
                  }}
                  viewport={{ once: true }}
                  className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed"
                >
                  {study.description}
                </motion.p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}