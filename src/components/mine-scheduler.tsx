"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MineScheduler() {
  return (
    <section className="relative py-20 bg-white dark:bg-neutral-950">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center overflow-hidden">
          
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Logo/Brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              viewport={{ once: true }}
              className="flex items-center gap-3"
            >
              <div className="w-16 h-16 bg-[#4ade80] rounded-xl flex items-center justify-center">
                <span className="text-white text-2xl font-bold">M</span>
              </div>
              <div className="space-y-0">
                <div className="text-xl font-bold text-black">MINE</div>
                <div className="text-xl font-bold text-black">SCHEDULER</div>
                <div className="text-xs text-gray-600 tracking-wider">BY UNISON MINING</div>
              </div>
            </motion.div>

            {/* Main Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-black leading-tight"
            >
              Fully Utilize The Mine Face with
              <span className="block text-black">Unison Mining's Mine Scheduler</span>
            </motion.h2>

            {/* Description Paragraphs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <p className="text-lg text-black leading-relaxed">
                Optimized mining goes beyond maximizing equipment utilization. Are your resources on-site, such as your workforce and equipment, being deployed in the right order, at the right time, to the right locations according to an optimal mine sequence?
              </p>
              
              <p className="text-lg text-black leading-relaxed">
                Discover how our proprietary Mine Scheduler tool enhances your resource utilization on-site, with an algorithm that optimizes deployment.
              </p>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Button className="group bg-[#4ade80] hover:bg-[#22c55e] text-white px-8 py-4 text-lg font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5">
                Learn More
                <ArrowRight className="ml-3 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Column - MacBook Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* MacBook Container */}
            <div className="relative max-w-4xl ml-auto transform translate-x-8">
              {/* MacBook Screen */}
              <div className="relative">
                {/* Screen Frame (MacBook Pro style) */}
                <div className="relative bg-gray-900 rounded-t-2xl p-4 shadow-2xl border border-gray-800">
                  {/* Screen Bezel */}
                  <div className="bg-black rounded-xl overflow-hidden relative">
                    {/* Dashboard Content */}
                    <motion.div
                      initial={{ opacity: 0, scale: 1.05 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.5 }}
                      viewport={{ once: true }}
                      className="relative w-full aspect-[16/10] bg-gradient-to-br from-slate-50 to-slate-100 p-6"
                    >
                      {/* macOS Window Header */}
                      <div className="flex items-center justify-between mb-6 bg-white rounded-t-lg px-6 py-3 -mx-6 -mt-6 border-b">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        </div>
                        <div className="text-sm text-gray-700 font-semibold">Mine Scheduler Dashboard</div>
                        <div className="w-16"></div>
                      </div>

                      {/* Dashboard Content */}
                      <div className="grid grid-cols-12 gap-4 h-full bg-white rounded-b-lg -mx-6 -mb-6 p-6">
                        {/* Left Sidebar */}
                        <div className="col-span-4 space-y-3">
                          {[...Array(8)].map((_, i) => (
                            <div key={i} className="bg-gray-50 rounded-lg px-4 py-3 shadow-sm border hover:shadow-md transition-shadow">
                              <div className="w-full h-3 bg-gradient-to-r from-blue-300 to-blue-200 rounded-full mb-2"></div>
                              <div className="w-4/5 h-2 bg-gray-300 rounded-full"></div>
                              <div className="w-3/5 h-2 bg-gray-200 rounded-full mt-1"></div>
                            </div>
                          ))}
                        </div>

                        {/* Main Chart Area */}
                        <div className="col-span-8 bg-white rounded-lg shadow-sm p-5 border">
                          {/* Stats Row */}
                          <div className="grid grid-cols-3 gap-4 mb-6">
                            {[
                              { label: 'Metric 1', value: '60.06%' },
                              { label: 'Metric 2', value: '61.06%' },
                              { label: 'Metric 3', value: '6.2%' }
                            ].map((stat, i) => (
                              <div key={i} className="text-center bg-gray-50 rounded-xl px-4 py-3 border">
                                <div className="text-xs text-gray-500 mb-1 font-medium">{stat.label}</div>
                                <div className="font-bold text-xl text-gray-800">{stat.value}</div>
                              </div>
                            ))}
                          </div>

                          {/* Gantt Chart Visualization */}
                          <div className="space-y-3">
                            {[
                              { name: 'Equipment 1', color: '#06b6d4', width: '75%', left: '5%' },
                              { name: 'Equipment 2', color: '#06b6d4', width: '60%', left: '15%' },
                              { name: 'Equipment 3', color: '#06b6d4', width: '80%', left: '10%' },
                              { name: 'Equipment 4', color: '#06b6d4', width: '45%', left: '20%' },
                              { name: 'Equipment 5', color: '#f59e0b', width: '90%', left: '0%' },
                              { name: 'Equipment 6', color: '#4ade80', width: '70%', left: '25%' },
                              { name: 'Equipment 7', color: '#06b6d4', width: '55%', left: '30%' }
                            ].map((item, i) => (
                              <div key={i} className="flex items-center gap-4">
                                <div className="w-20 text-sm text-gray-700 font-medium">{item.name}</div>
                                <div className="flex-1 relative h-7 bg-gray-100 rounded-lg border">
                                  <div 
                                    className="absolute h-full rounded-lg shadow-sm"
                                    style={{
                                      left: item.left,
                                      width: item.width,
                                      backgroundColor: item.color,
                                      opacity: 0.85
                                    }}
                                  ></div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* MacBook Keyboard (Space Gray) */}
                <div className="bg-gray-800 rounded-b-2xl h-8 relative border-l border-r border-b border-gray-800">
                  {/* Keyboard Surface */}
                  <div className="absolute inset-x-0 top-2 h-5 bg-gray-700 rounded-b-xl mx-3">
                    {/* Key Grid Pattern */}
                    <div className="grid grid-cols-20 gap-px p-1 h-full">
                      {[...Array(60)].map((_, i) => (
                        <div key={i} className="bg-gray-600 rounded-sm opacity-60"></div>
                      ))}
                    </div>
                  </div>
                  {/* Trackpad */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 top-3 w-16 h-3 bg-gray-600 rounded-lg border border-gray-500"></div>
                </div>

                {/* MacBook Base/Stand */}
                <div className="relative">
                  <div className="mx-auto w-40 h-3 bg-gradient-to-r from-gray-700 via-gray-500 to-gray-700 rounded-full shadow-lg"></div>
                  <div className="mx-auto w-32 h-1 bg-gray-400 rounded-full mt-1 opacity-40"></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}