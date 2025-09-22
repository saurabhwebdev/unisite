"use client";

import { motion } from "framer-motion";
import { Linkedin, Youtube } from "lucide-react";

export function Footer() {
  const siteLinks = [
    { name: "Insights", href: "#" },
    { name: "News", href: "#" },
    { name: "About Us", href: "#" },
    { name: "Contact Us", href: "#" }
  ];

  const companyLogos = [
    { name: "UNISON MINING CONSULTING", color: "#4ade80" },
    { name: "RENOIR CONSULTING", color: "#4ade80" },
    { name: "RENOIR ESG", color: "#4ade80" },
    { name: "RENOIR AVANZA", color: "#4ade80" },
    { name: "RENOIR CGI CONSULTING", color: "#4ade80" }
  ];

  const legalLinks = [
    "Data Protection Policy",
    "GDPR Cookie Policy", 
    "Legal Statement"
  ];

  return (
    <footer className="bg-white dark:bg-neutral-950 border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Site Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-6">
            Site Links
          </h3>
          <nav className="flex flex-wrap justify-center items-center gap-2 text-neutral-600 dark:text-neutral-300">
            {siteLinks.map((link, index) => (
              <div key={link.name} className="flex items-center">
                <a 
                  href={link.href}
                  className="hover:text-[#4ade80] transition-colors duration-200 text-base"
                >
                  {link.name}
                </a>
                {index < siteLinks.length - 1 && (
                  <span className="mx-3 text-neutral-400">|</span>
                )}
              </div>
            ))}
          </nav>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
          viewport={{ once: true }}
          className="flex justify-center gap-6 mb-12"
        >
          <a 
            href="#" 
            className="w-10 h-10 bg-neutral-100 dark:bg-neutral-800 rounded-full flex items-center justify-center hover:bg-[#4ade80] hover:text-white transition-all duration-200 group"
          >
            <Linkedin className="w-5 h-5 text-neutral-600 dark:text-neutral-300 group-hover:text-white" />
          </a>
          <a 
            href="#" 
            className="w-10 h-10 bg-neutral-100 dark:bg-neutral-800 rounded-full flex items-center justify-center hover:bg-[#4ade80] hover:text-white transition-all duration-200 group"
          >
            <Youtube className="w-5 h-5 text-neutral-600 dark:text-neutral-300 group-hover:text-white" />
          </a>
        </motion.div>

        {/* Divider Line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
          viewport={{ once: true }}
          className="w-full h-px bg-neutral-200 dark:bg-neutral-700 mb-12"
        ></motion.div>

        {/* Company Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center items-center gap-8 lg:gap-12 mb-12"
        >
          {companyLogos.map((company, index) => (
            <motion.div
              key={company.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ 
                duration: 0.4, 
                ease: [0.25, 0.1, 0.25, 1], 
                delay: 0.4 + index * 0.1 
              }}
              viewport={{ once: true }}
              className="flex items-center space-x-2"
            >
              {/* Logo placeholder */}
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4ade80] to-[#22c55e] flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  {company.name.split(' ')[0].charAt(0)}
                </span>
              </div>
              {/* Company name */}
              <div className="text-sm font-medium text-neutral-600 dark:text-neutral-300 max-w-32 leading-tight">
                {company.name}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Copyright and Legal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="flex flex-wrap justify-center items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
            <span>Copyright© 2025 Unison Mining Consulting. All rights reserved</span>
            <span className="hidden sm:inline">|</span>
            {legalLinks.map((link, index) => (
              <div key={link} className="flex items-center">
                <a 
                  href="#"
                  className="hover:text-[#4ade80] transition-colors duration-200"
                >
                  {link}
                </a>
                {index < legalLinks.length - 1 && (
                  <span className="mx-2">|</span>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}