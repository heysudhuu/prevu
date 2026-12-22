'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface ChaiTrayIllustrationProps {
  selectedAmount: number | 'custom'
  customAmount: number
}

function SteamWisps({ xOffset = 0, color = '#fbbf24' }: { xOffset?: number; color?: string }) {
  return (
    <g transform={`translate(${xOffset}, 0)`}>
      {[0, 1, 2].map((i) => (
        <motion.path
          key={i}
          d={`M ${95 + i * 16} 92 Q ${88 + i * 16} 72 ${97 + i * 16} 54 T ${95 + i * 16} 24`}
          fill="none"
          stroke={color}
          strokeWidth={2.6}
          strokeLinecap="round"
          initial={{ opacity: 0, pathLength: 0.2, y: 10 }}
          animate={{
            opacity: [0, 0.72, 0],
            pathLength: [0.2, 1, 0.6],
            y: [12, -8, -22],
          }}
          transition={{
            duration: 2.3 + i * 0.35,
            repeat: Infinity,
            delay: i * 0.55,
            ease: 'easeInOut',
          }}
        />
      ))}
    </g>
  )
}

function CuttingChaiGlass({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Soft warm glow */}
      <ellipse cx="110" cy="172" rx="46" ry="10" fill="rgba(251,191,36,0.2)" />
      {/* Glass body */}
      <path
        d="M 74 96 L 84 166 Q 85 174 94 174 L 126 174 Q 135 174 136 166 L 146 96 Z"
        fill="rgba(255,255,255,0.08)"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="2.5"
      />
      {/* Fluted ridges */}
      <line x1="94" y1="120" x2="97" y2="168" stroke="rgba(255,255,255,0.16)" strokeWidth="2" strokeLinecap="round" />
      <line x1="110" y1="120" x2="110" y2="168" stroke="rgba(255,255,255,0.16)" strokeWidth="2" strokeLinecap="round" />
      <line x1="126" y1="120" x2="123" y2="168" stroke="rgba(255,255,255,0.16)" strokeWidth="2" strokeLinecap="round" />
      {/* Chai liquid pouring fill */}
      <motion.path
        d="M 78 112 L 85 164 Q 86 171 94 171 L 126 171 Q 134 171 135 164 L 142 112 Z"
        fill="url(#chaiLiquidGrad)"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        style={{ transformOrigin: '110px 171px' }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Creamy foam top */}
      <motion.ellipse
        cx="110"
        cy="112"
        rx="32"
        ry="6.5"
        fill="#fde68a"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.92, scale: 1 }}
        transition={{ delay: 0.35, duration: 0.4 }}
      />
      {/* Glass rim highlight */}
      <ellipse cx="110" cy="96" rx="36" ry="7" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
      {/* Specular shine */}
      <path d="M 86 108 L 91 158" stroke="rgba(255,255,255,0.35)" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  )
}

function SamosaGraphic({ x = 152, y = 112, rotate = 6 }: { x?: number; y?: number; rotate?: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <motion.g
        initial={{ y: -22, opacity: 0, rotate: rotate - 10 }}
        animate={{ y: 0, opacity: 1, rotate }}
        style={{ transformOrigin: '40px 40px' }}
        transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.18 }}
      >
        {/* Crispy shadow */}
        <ellipse cx="40" cy="58" rx="36" ry="8" fill="rgba(0,0,0,0.45)" />
        {/* Main golden pyramid */}
        <path
          d="M 42 4 L 78 52 Q 80 58 72 58 L 8 58 Q 0 58 4 50 Z"
          fill="url(#samosaGrad)"
          stroke="#b45309"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Fold crease */}
        <path d="M 42 6 L 46 57" stroke="rgba(146,64,14,0.45)" strokeWidth="2" strokeLinecap="round" />
        {/* Light golden flake highlight */}
        <path d="M 38 14 L 18 46" stroke="rgba(254,243,199,0.55)" strokeWidth="2.5" strokeLinecap="round" />
        {/* Crispy dots */}
        <circle cx="30" cy="40" r="1.8" fill="#b45309" opacity="0.55" />
        <circle cx="56" cy="42" r="2" fill="#92400e" opacity="0.5" />
        <circle cx="62" cy="50" r="1.5" fill="#92400e" opacity="0.45" />
        <circle cx="24" cy="50" r="1.4" fill="#b45309" opacity="0.45" />
      </motion.g>
    </g>
  )
}

function MintChutneyBowl({ x = 132, y = 148 }: { x?: number; y?: number }) {
  return (
    <motion.g
      transform={`translate(${x}, ${y})`}
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.35, type: 'spring', stiffness: 280, damping: 20 }}
    >
      <path d="M 4 14 Q 20 34 36 14 Z" fill="#1e293b" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
      <ellipse cx="20" cy="14" rx="16" ry="5" fill="#10b981" stroke="#34d399" strokeWidth="1.2" />
      <ellipse cx="16" cy="13" rx="5" ry="1.6" fill="#a7f3d0" opacity="0.7" />
    </motion.g>
  )
}

export default function ChaiTrayIllustration({
  selectedAmount,
  customAmount,
}: ChaiTrayIllustrationProps) {
  const mode =
    selectedAmount === 20
      ? 'chai'
      : selectedAmount === 50
      ? 'samosa'
      : selectedAmount === 100
      ? 'server'
      : selectedAmount === 250
      ? 'rocket'
      : 'custom'

  const caption =
    mode === 'chai'
      ? 'Serving 1 Hot Cutting Chai'
      : mode === 'samosa'
      ? 'Serving Chai + Crispy Samosa Plate'
      : mode === 'server'
      ? 'Fueling Prevu Servers All Week'
      : mode === 'rocket'
      ? 'Launching Vault to Full Speed'
      : `Serving Custom ₹${Math.max(1, customAmount)} Treat`

  return (
    <div className="relative flex flex-col items-center justify-center w-full max-w-[280px] mx-auto">
      {/* Radial glow matching active tier */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-4 rounded-full blur-3xl opacity-45 transition-colors duration-500 ${
          mode === 'samosa'
            ? 'bg-amber-500/40'
            : mode === 'server'
            ? 'bg-emerald-500/45'
            : mode === 'rocket'
            ? 'bg-cyan-500/45'
            : 'bg-emerald-400/35'
        }`}
      />

      <div className="relative z-10 w-[260px] h-[195px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          {mode === 'chai' && (
            <motion.svg
              key="scene-chai"
              viewBox="0 0 260 200"
              className="w-full h-full overflow-visible"
              initial={{ opacity: 0, y: 18, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            >
              <defs>
                <linearGradient id="chaiLiquidGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d97706" />
                  <stop offset="55%" stopColor="#92400e" />
                  <stop offset="100%" stopColor="#451a03" />
                </linearGradient>
              </defs>
              {/* Saucer plate */}
              <ellipse cx="130" cy="175" rx="72" ry="13" fill="rgba(16,185,129,0.12)" stroke="rgba(16,185,129,0.45)" strokeWidth="2" />
              <ellipse cx="130" cy="172" rx="52" ry="8" fill="rgba(255,255,255,0.05)" />
              <SteamWisps xOffset={20} color="#fde68a" />
              <CuttingChaiGlass x={20} y={0} />
            </motion.svg>
          )}

          {mode === 'samosa' && (
            <motion.svg
              key="scene-samosa"
              viewBox="0 0 280 200"
              className="w-full h-full overflow-visible"
              initial={{ opacity: 0, x: 26, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 240, damping: 21 }}
            >
              <defs>
                <linearGradient id="chaiLiquidGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="55%" stopColor="#b45309" />
                  <stop offset="100%" stopColor="#451a03" />
                </linearGradient>
                <linearGradient id="samosaGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#fde68a" />
                  <stop offset="45%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#b45309" />
                </linearGradient>
              </defs>
              {/* Serving Plate */}
              <ellipse cx="140" cy="172" rx="120" ry="18" fill="#111827" stroke="rgba(16,185,129,0.5)" strokeWidth="2.5" />
              <ellipse cx="140" cy="168" rx="96" ry="12" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
              {/* Chai glass on left side of plate */}
              <SteamWisps xOffset={-18} color="#fde68a" />
              <CuttingChaiGlass x={-18} y={-2} scale={0.94} />
              {/* Crispy Golden Samosa on right side of plate */}
              <SamosaGraphic x={156} y={108} rotate={4} />
              {/* Mint green chutney bowl tucked in front */}
              <MintChutneyBowl x={122} y={146} />
            </motion.svg>
          )}

          {mode === 'server' && (
            <motion.svg
              key="scene-server"
              viewBox="0 0 260 200"
              className="w-full h-full overflow-visible"
              initial={{ opacity: 0, y: 18, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 250, damping: 22 }}
            >
              <defs>
                <linearGradient id="chaiLiquidGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#78350f" />
                </linearGradient>
              </defs>
              {/* Base shadow */}
              <ellipse cx="130" cy="178" rx="98" ry="12" fill="rgba(16,185,129,0.15)" />
              {/* Server Rack Stack */}
              {[0, 1, 2].map((i) => (
                <g key={i} transform={`translate(96, ${54 + i * 38})`}>
                  <rect
                    width="116"
                    height="30"
                    rx="7"
                    fill="#0d1117"
                    stroke="rgba(16,185,129,0.5)"
                    strokeWidth="1.8"
                  />
                  {/* Vents */}
                  <line x1="56" y1="11" x2="100" y2="11" stroke="rgba(255,255,255,0.16)" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="56" y1="19" x2="90" y2="19" stroke="rgba(255,255,255,0.1)" strokeWidth="2.5" strokeLinecap="round" />
                  {/* Pulsing emerald LED */}
                  <motion.circle
                    cx="18"
                    cy="15"
                    r="4"
                    fill="#10b981"
                    animate={{ opacity: [0.35, 1, 0.35] }}
                    transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.28 }}
                  />
                  <motion.circle
                    cx="32"
                    cy="15"
                    r="3.2"
                    fill="#38bdf8"
                    animate={{ opacity: [0.25, 0.95, 0.25] }}
                    transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.4 + 0.2 }}
                  />
                </g>
              ))}
              {/* Chai powering the server */}
              <SteamWisps xOffset={-46} color="#fde68a" />
              <CuttingChaiGlass x={-32} y={40} scale={0.75} />
              {/* Flowing energy pulse */}
              <motion.path
                d="M 78 135 Q 88 122 96 122"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
                strokeDasharray="4 4"
                animate={{ strokeDashoffset: [16, 0] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
              />
            </motion.svg>
          )}

          {mode === 'rocket' && (
            <motion.svg
              key="scene-rocket"
              viewBox="0 0 260 200"
              className="w-full h-full overflow-visible"
              initial={{ opacity: 0, y: 24, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -18, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
            >
              {/* Orbit sparkles */}
              {[
                { x: 52, y: 48, d: 0 },
                { x: 208, y: 54, d: 0.4 },
                { x: 68, y: 142, d: 0.7 },
                { x: 196, y: 138, d: 0.2 },
              ].map((s, idx) => (
                <motion.circle
                  key={idx}
                  cx={s.x}
                  cy={s.y}
                  r="3.2"
                  fill={idx % 2 === 0 ? '#10b981' : '#fde68a'}
                  animate={{ opacity: [0.2, 1, 0.2], scale: [0.7, 1.35, 0.7] }}
                  transition={{ duration: 1.8, repeat: Infinity, delay: s.d }}
                />
              ))}
              {/* Rocket floating */}
              <motion.g
                animate={{ y: [-4, 5, -4] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                {/* Flame */}
                <motion.path
                  d="M 118 138 Q 130 176 142 138 Z"
                  fill="#10b981"
                  animate={{ scaleY: [0.85, 1.18, 0.85] }}
                  style={{ transformOrigin: '130px 138px' }}
                  transition={{ duration: 0.35, repeat: Infinity }}
                />
                <motion.path
                  d="M 123 138 Q 130 162 137 138 Z"
                  fill="#fde68a"
                  animate={{ scaleY: [0.9, 1.25, 0.9] }}
                  style={{ transformOrigin: '130px 138px' }}
                  transition={{ duration: 0.25, repeat: Infinity }}
                />
                {/* Fins */}
                <path d="M 106 116 L 88 136 L 108 134 Z" fill="#059669" />
                <path d="M 154 116 L 172 136 L 152 134 Z" fill="#059669" />
                {/* Body */}
                <path
                  d="M 130 28 Q 158 64 154 134 L 106 134 Q 102 64 130 28 Z"
                  fill="#e6edf3"
                  stroke="#10b981"
                  strokeWidth="2.5"
                />
                {/* Nose cone */}
                <path d="M 130 28 Q 145 48 148 64 L 112 64 Q 115 48 130 28 Z" fill="#10b981" />
                {/* Window */}
                <circle cx="130" cy="90" r="13" fill="#070a0d" stroke="#38bdf8" strokeWidth="3" />
                <circle cx="126" cy="86" r="3.5" fill="#bae6fd" opacity="0.8" />
              </motion.g>
            </motion.svg>
          )}

          {mode === 'custom' && (
            <motion.svg
              key="scene-custom"
              viewBox="0 0 260 200"
              className="w-full h-full overflow-visible"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            >
              <defs>
                <linearGradient id="chaiLiquidGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="100%" stopColor="#065f46" />
                </linearGradient>
              </defs>
              <ellipse cx="130" cy="175" rx="74" ry="13" fill="rgba(16,185,129,0.16)" stroke="rgba(16,185,129,0.45)" strokeWidth="2" />
              <SteamWisps xOffset={20} color="#6ee7b7" />
              <CuttingChaiGlass x={20} y={0} />
              {/* Floating heart */}
              <motion.path
                d="M 186 78 C 186 68 172 68 172 78 C 172 88 186 96 186 96 C 186 96 200 88 200 78 C 200 68 186 68 186 78 Z"
                fill="#10b981"
                animate={{ y: [-3, -10, -3], scale: [1, 1.12, 1] }}
                transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.svg>
          )}
        </AnimatePresence>
      </div>

      {/* Live Tray Caption Pill */}
      <motion.div
        key={caption}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="relative z-10 mt-1 inline-flex items-center rounded-full border border-white/[0.1] bg-[#070a0d]/85 px-3.5 py-1 text-[11px] font-mono text-zinc-300 tabular-nums"
      >
        {caption}
      </motion.div>
    </div>
  )
}
