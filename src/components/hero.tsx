"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const HERO_IMAGE_URL =
  "https://images.pexels.com/photos/9599935/pexels-photo-9599935.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1";

export function Hero() {
  return (
    <section className="relative w-full min-h-[92vh] overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 -z-30 bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_IMAGE_URL})` }}
      />
      {/* Warm and dark overlays for readability */}
      <div className="absolute inset-0 -z-20 bg-black/45" />
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(120%_80%_at_50%_0%,rgba(64,41,23,0.55)_0%,rgba(0,0,0,0)_60%)]" />

      {/* Hero content */}
      <div className="relative z-10 mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 pt-48 pb-16">
        <h1 className="text-white font-semibold tracking-tight leading-tight drop-shadow-[0_2px_20px_rgba(0,0,0,0.35)] text-4xl sm:text-6xl lg:text-7xl">
          <span className="block">Change Management</span>
          <span className="block">For Miners, by Miners</span>
        </h1>
        <p className="mt-8 max-w-4xl text-white/90 text-lg sm:text-xl leading-relaxed">
          We work with your teams at the mine site level, to problem-solve your biggest operational
          challenges. Our goal is simple – to create a measurable positive impact in mine performance
          for our clients across the full value chain.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Button className="group rounded-full bg-[#9BE775] text-[#0b2b14] hover:bg-[#8fe066] h-12 px-6 text-base sm:text-lg shadow transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0">
            Achieve Data-Driven Mining in 2025
            <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
          </Button>
          <Button variant="secondary" className="group rounded-full bg-white/90 text-gray-900 hover:bg-white h-12 px-6 text-base sm:text-lg shadow transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0">
            Learn More
            <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
}
