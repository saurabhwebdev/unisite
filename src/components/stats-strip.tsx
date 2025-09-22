"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function AnimatedNumber({ value, duration = 2000 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px" });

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
    } else {
      setCount(value); // Fallback: show the value immediately if not in view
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
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1]
      }}
      className="text-4xl sm:text-6xl lg:text-7xl font-semibold text-neutral-900 dark:text-white"
    >
      {count}
    </motion.span>
  );
}

export function StatsStrip() {
  return (
    <section className="relative py-3 bg-[#e5e2e2] dark:bg-neutral-900" style={{backgroundColor: '#e5e2e2'}}>
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-neutral-300 dark:divide-neutral-700">
            {/* Col 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              viewport={{ once: true }}
              className="px-2 py-2 sm:px-3 sm:py-3 text-center"
            >
              <div className="flex items-center justify-center gap-0.5">
                <AnimatedNumber value={31} duration={1500} />
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.4 }}
                  className="text-4xl sm:text-6xl lg:text-7xl font-semibold text-neutral-900 dark:text-white"
                >
                  +
                </motion.span>
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.0, duration: 0.4 }}
                  className="ml-1 text-lg sm:text-xl text-neutral-700 dark:text-neutral-200"
                >
                  Countries
                </motion.span>
              </div>
            </motion.div>
            {/* Col 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
              viewport={{ once: true }}
              className="px-2 py-2 sm:px-3 sm:py-3 text-center"
            >
              <div className="flex items-center justify-center gap-0.5">
                <AnimatedNumber value={400} duration={1800} />
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.0, duration: 0.4 }}
                  className="text-4xl sm:text-6xl lg:text-7xl font-semibold text-neutral-900 dark:text-white"
                >
                  +
                </motion.span>
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2, duration: 0.4 }}
                  className="ml-1 text-lg sm:text-xl text-neutral-700 dark:text-neutral-200"
                >
                  Global Projects Completed
                </motion.span>
              </div>
            </motion.div>
            {/* Col 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.4 }}
              viewport={{ once: true }}
              className="px-2 py-2 sm:px-3 sm:py-3 text-center"
            >
              <div className="flex items-center justify-center gap-0.5">
                <AnimatedNumber value={20} duration={1300} />
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.4 }}
                  className="text-4xl sm:text-6xl lg:text-7xl font-semibold text-neutral-900 dark:text-white"
                >
                  +
                </motion.span>
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.4 }}
                  className="ml-1 text-lg sm:text-xl text-neutral-700 dark:text-neutral-200"
                >
                  Years of Measurable Results
                </motion.span>
              </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
}
