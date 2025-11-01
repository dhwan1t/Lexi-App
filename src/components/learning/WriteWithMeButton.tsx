'use client'

import Link from 'next/link'
import { Edit3 } from 'lucide-react'
import { motion } from 'framer-motion'

export default function WriteWithMeButton() {
  return (
    <Link href="/learn-writing">
      <motion.button
        className="group relative px-8 py-4 bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white font-semibold rounded-lg shadow-md overflow-hidden cursor-pointer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2 }}
      >
        {/* Glowing border effect on hover */}
        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#2563eb] to-[#3b82f6] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300 -z-10"></div>
        
        {/* Shadow glow on hover */}
        <div className="absolute inset-0 rounded-lg shadow-lg shadow-blue-400/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
        
        <span className="relative flex items-center justify-center gap-2 transition-colors duration-300 group-hover:text-white">
          <motion.span
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              repeatDelay: 3,
              ease: "easeInOut"
            }}
          >
            <Edit3 className="h-5 w-5" />
          </motion.span>
          Write with Me
        </span>
      </motion.button>
    </Link>
  )
}

