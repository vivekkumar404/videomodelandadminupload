"use client";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-zinc-800 bg-black/50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.a
            href="#home"
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 text-xl font-bold text-white"
          >
            <Play className="w-6 h-6 text-rose-500" fill="currentColor" />
            <span>Nishu</span>
          </motion.a>

          <div className="text-zinc-500 text-sm text-center">
            © {new Date().getFullYear()} Nishu. All rights reserved.
          </div>

          <div className="text-zinc-500 text-sm">
            Made with <span className="text-rose-500">♥</span> by Nishu
          </div>
        </div>
      </div>
    </footer>
  );
}