"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const navLinks = [
  { name: "Projects", href: "/projects" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-6 inset-x-0 z-[100] flex justify-center px-4">
      <motion.div 
        initial={{ y: -20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }}   
        className="flex items-center gap-4 bg-black/40 backdrop-blur-xl border border-white/10 px-4 py-2 rounded-full shadow-[0_8px_32px_0_rgba(0,0,0,0.8)]"
      >
        {/* Logo Initials - Cleaner for a pill nav */}
        <Link 
          href="/" 
          className="px-3 py-1 text-xs font-bold tracking-[0.2em] hover:opacity-70 transition-opacity uppercase border-r border-white/10 mr-2"
        >
          LN
        </Link>

        {/* Links */}
        <ul className="flex items-center gap-2 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href} className="relative">
                <Link 
                  href={link.href} 
                  className={`relative px-4 py-2 transition-colors duration-300 block ${
                    isActive ? "text-white" : "text-white/50 hover:text-white"
                  }`}
                >
                  {link.name}
                  
                  {/* The "Active" Indicator - Smooth sliding background */}
                  {isActive && (
                    <motion.div 
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-white/10 rounded-full -z-10"
                      transition={{ type: "spring", duration: 0.6 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </motion.div>
    </nav>
  );
}