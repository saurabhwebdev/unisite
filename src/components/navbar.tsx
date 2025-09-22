"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

export function Navbar({ className }: { className?: string }) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  return (
    <motion.nav
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: scrolled ? 0 : 24, opacity: 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className={cn("fixed inset-x-0 top-0 z-[99999] w-full outline-none ring-0", className)}
    >
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "relative text-white shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-all duration-300 z-[99999] outline-none ring-0",
            scrolled
              ? "rounded-2xl bg-neutral-900/60 shadow-lg"
              : "rounded-3xl bg-white/15 shadow-xl"
          )}
        >
          {/* subtle highlight overlay */}
          <div
            className={cn(
              "pointer-events-none absolute inset-0 opacity-[0.2]",
              scrolled
                ? "rounded-2xl bg-gradient-to-b from-[#9BE775]/8 to-transparent"
                : "rounded-3xl bg-gradient-to-b from-[#9BE775]/12 to-transparent"
            )}
          />

          <div className={cn("transition-all duration-300", scrolled ? "p-3 sm:p-4" : "p-4 sm:p-6")}> 
            <div className="grid grid-cols-[auto_1fr_auto] items-center gap-6">
              {/* Left: Brand */}
              <div className="flex items-center gap-3">
                {/* Placeholder icon */}
                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-[#1a6fe8]/90 grid place-items-center font-bold shadow-[inset_0_0_0_1px_rgba(255,255,255,0.4)]">
                  <span className="text-white">U</span>
                </div>
                <div className="leading-tight">
                  <div className="text-lg sm:text-xl font-semibold tracking-wide text-[#35b26b]">UNISON MINING</div>
                  <div className="text-lg sm:text-xl font-semibold tracking-wide text-[#35b26b]">CONSULTING</div>
                </div>
              </div>

              {/* Middle: Tagline + Menu */}
              <div className="flex min-w-0 flex-col items-center text-center">
                <div className="inline-flex flex-col items-center">
                  <div className="text-lg sm:text-xl tracking-[0.25em] uppercase text-white">
                    CHANGE MANAGEMENT <span className="mx-2">|</span> FOR MINERS, BY MINERS
                  </div>
                  <div className="mt-2 h-px w-full bg-white/30" />
                </div>
                <div className="mt-2">
                  <NavigationMenu className="justify-center" viewport={false}>
                    <NavigationMenuList className="justify-center gap-6 p-0">
                      <NavItem label="Value Chain">
                        <MenuContentList items={["Exploration", "Development", "Operations", "Closure"]} />
                      </NavItem>
                      <NavItem label="Services">
                        <MenuContentList items={["Advisory", "Change", "Technology", "Training"]} />
                      </NavItem>
                      <NavItem label="Insights">
                        <MenuContentList items={["Articles", "Case Studies", "Events"]} />
                      </NavItem>
                      <NavItem label="News">
                        <MenuContentList items={["Press", "Updates"]} />
                      </NavItem>
                      <NavigationMenuItem>
                        <NavigationMenuLink asChild>
                          <Link href="#about" className="text-lg sm:text-xl px-0 py-1.5 rounded-md hover:text-[#9BE775] focus:text-[#9BE775] active:text-[#9BE775] hover:bg-transparent transition-colors">About Us</Link>
                        </NavigationMenuLink>
                      </NavigationMenuItem>
                    </NavigationMenuList>
                  </NavigationMenu>
                </div>
              </div>

              {/* Right: CTA */}
              <div className="flex items-center justify-end">
                <Button asChild className="group rounded-full bg-[#9BE775] text-[#0b2b14] hover:bg-[#8fe066] px-6 sm:px-7 h-12 sm:h-14 text-lg sm:text-xl font-medium shadow transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0">
                  <Link href="#contact">
                    <span>Contact Us</span>
                    <ArrowRight className="ml-2 h-5 w-5 sm:h-6 sm:w-6 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

function NavItem({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger className="bg-transparent px-0 py-1 text-lg sm:text-xl font-medium text-white/90 hover:text-[#9BE775] focus:text-[#9BE775] hover:bg-transparent focus:bg-transparent data-[state=open]:text-[#9BE775] data-[state=open]:bg-transparent rounded-none focus-visible:ring-0 focus-visible:outline-none transition-colors">
        {label}
      </NavigationMenuTrigger>
      <NavigationMenuContent className="min-w-[260px] bg-white/95 text-foreground dark:bg-neutral-900/85 dark:text-white border border-[#9BE775]/20 dark:border-white/10 shadow-[0_10px_30px_rgba(53,178,107,0.08)] rounded-lg">
        {children}
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
}

function MenuContentList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-1 p-2 w-[260px] text-left">
      {items.map((item) => (
        <li key={item}>
          <NavigationMenuLink asChild>
            <Link
              className="block rounded-md px-3 py-2 text-lg sm:text-xl text-foreground hover:bg-[#9BE775]/10 hover:text-[#35b26b] transition-colors"
              href="#"
            >
              {item}
            </Link>
          </NavigationMenuLink>
        </li>
      ))}
    </ul>
  );
}
