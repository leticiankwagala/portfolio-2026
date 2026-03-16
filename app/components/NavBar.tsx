"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    // 'fixed' keeps it at the top while you scroll
    // 'inset-x-0' centers it horizontally
    <nav className="fixed top-6 inset-x-0 z-[100] flex justify-center px-4">
      <motion.div 
        initial={{ y: -20, opacity: 0 }} // Start slightly higher and invisible
        animate={{ y: 0, opacity: 1 }}   // Slide down and fade in
        transition={{ duration: 0.5 }}   // Take 0.5 seconds
        className="flex items-center gap-8 bg-white/10 dark:bg-black/20 backdrop-blur-md border border-white/20 px-8 py-3 rounded-full shadow-2xl"
      >
        {/* The Logo */}
        <Link href="/" className="text-sm font-bold tracking-tighter hover:opacity-70 transition-opacity">
          MY PORTFOLIO
        </Link>

        {/* Separator Line */}
        <div className="w-[1px] h-4 bg-white/20" />

        {/* Links */}
        <ul className="flex items-center gap-6 text-sm font-medium">
          <li>
            <Link href="/projects" className="hover:text-blue-400 transition-colors">Projects</Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-blue-400 transition-colors">About</Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-blue-400 transition-colors">Contact</Link>
          </li>
        </ul>
      </motion.div>
    </nav>
  );
}