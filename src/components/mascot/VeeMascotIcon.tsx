'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface VeeMascotIconProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  animated?: boolean
  showStatusDot?: boolean
  showGlow?: boolean
}

const SIZE_CONFIG = {
  xs: { width: 14, height: 22, sparkSize: 'w-2 h-2', dotOffset: '-top-0.5 -right-0.5' },
  sm: { width: 20, height: 30, sparkSize: 'w-2.5 h-2.5', dotOffset: '-top-1 -right-1' },
  md: { width: 26, height: 38, sparkSize: 'w-3 h-3', dotOffset: '-top-1 -right-1' },
  lg: { width: 36, height: 54, sparkSize: 'w-3.5 h-3.5', dotOffset: '-top-1.5 -right-1.5' },
  xl: { width: 50, height: 75, sparkSize: 'w-4 h-4', dotOffset: '-top-2 -right-2' }
}

export default function VeeMascotIcon({
  size = 'sm',
  className = '',
  animated = true,
  showStatusDot = false,
  showGlow = true
}: VeeMascotIconProps) {
  const config = SIZE_CONFIG[size] || SIZE_CONFIG.sm

  return (
    <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
      {/* Background Soft Neon Radial Pulse Aura */}
      {showGlow && (
        <span 
          className="absolute inset-0 rounded-full blur-md bg-gradient-to-tr from-red-600/30 via-rose-500/20 to-amber-500/10 pointer-events-none transform -translate-y-0.5 scale-125"
          aria-hidden="true"
        />
      )}

      {/* Floating Animated Mascot Container */}
      <motion.div
        className="relative z-10 flex items-center justify-center"
        animate={
          animated
            ? {
                y: [0, -3.5, 0],
                rotate: [0, -2, 2, 0],
                transition: {
                  y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
                  rotate: { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }
                }
              }
            : undefined
        }
        whileHover={
          animated
            ? {
                scale: 1.18,
                rotate: [-2, 8, -6, 0],
                transition: { duration: 0.35, ease: 'easeOut' }
              }
            : undefined
        }
      >
        {/* Antenna Electric Energy Spark / Pulse */}
        {animated && (
          <motion.div
            className={`absolute -top-1 left-0 z-20 pointer-events-none flex items-center justify-center`}
            animate={{
              opacity: [0.6, 1, 0.4, 0.9, 0.6],
              scale: [0.9, 1.25, 0.95, 1.2, 0.9],
              filter: [
                'drop-shadow(0 0 2px #facc15)',
                'drop-shadow(0 0 6px #ef4444)',
                'drop-shadow(0 0 2px #facc15)'
              ]
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          >
            <svg 
              className={config.sparkSize} 
              viewBox="0 0 24 24" 
              fill="currentColor"
            >
              <path 
                d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" 
                className="text-amber-300 drop-shadow-[0_0_4px_rgba(250,204,21,0.9)]" 
              />
            </svg>
          </motion.div>
        )}

        {/* Crisp Transparent Mascot Image */}
        <div 
          className="relative transition-all duration-300 drop-shadow-[0_2px_8px_rgba(239,68,68,0.35)] group-hover:drop-shadow-[0_4px_14px_rgba(239,68,68,0.7)]"
          style={{ width: `${config.width}px`, height: `${config.height}px` }}
        >
          <Image
            src="/images/vee-mascot.png"
            alt="Vee AI Mascot"
            width={140}
            height={218}
            className="w-full h-full object-contain filter contrast-105"
            priority
          />
        </div>
      </motion.div>

      {/* Online Status Ping Dot */}
      {showStatusDot && (
        <span className={`absolute ${config.dotOffset} z-30 flex h-2.5 w-2.5`}>
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3fb950] opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#3fb950] border-2 border-[#0d1117]" />
        </span>
      )}
    </div>
  )
}
