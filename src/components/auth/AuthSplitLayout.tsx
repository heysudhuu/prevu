'use client'

import React from 'react'
import LanyardShowcase from '@/components/auth/LanyardShowcase'
import GlitterWarp from '@/components/ui/GlitterWarp'
import SnowCap from '@/components/ui/kinetic/SnowCap'
import { Move } from 'lucide-react'

export default function AuthSplitLayout({ children }: { children: React.ReactNode }) {
  return (
    <GlitterWarp count={420} speed={0.55} color="#ffffff" className="min-h-screen bg-black text-white">
      <style>{`
        .auth-bw {
          --prevu-bg: #000000;
          --prevu-surface: #09090b;
          --prevu-surface-light: #27272a;
          --prevu-accent: #ffffff;
        }
        .auth-bw .bg-prevu-surface,
        .auth-bw .bg-prevu-surface\\/90 {
          background-color: #09090b !important;
          border-color: #27272a !important;
        }
        .auth-bw button[type="submit"],
        .auth-bw button.bg-prevu-accent,
        .auth-bw button.bg-emerald-600,
        .auth-bw button.bg-emerald-500 {
          background: #ffffff !important;
          background-image: none !important;
          color: #000000 !important;
          box-shadow: 0 4px 20px rgba(255, 255, 255, 0.12) !important;
        }
        .auth-bw button[type="submit"]:hover,
        .auth-bw button.bg-prevu-accent:hover,
        .auth-bw button.bg-emerald-600:hover,
        .auth-bw button.bg-emerald-500:hover {
          background: #e4e4e7 !important;
        }
        .auth-bw .text-prevu-accent,
        .auth-bw .text-emerald-400,
        .auth-bw .text-emerald-300 {
          color: #ffffff !important;
        }
        .auth-bw .border-prevu-accent,
        .auth-bw .focus\\:border-prevu-accent:focus {
          border-color: #ffffff !important;
        }
      `}</style>

      <div className="auth-bw relative min-h-screen bg-transparent flex items-center justify-center px-4 sm:px-8 overflow-hidden">
        {/* Subtle centered ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[420px] rounded-full bg-white/[0.03] blur-[160px] pointer-events-none" />

        {/* Full-viewport Desktop-Only Lanyard (hangs from top edge, swings freely with zero clipping) */}
        <div className="hidden lg:block absolute inset-0 z-10">
          <LanyardShowcase />
          <div className="pointer-events-none absolute bottom-8 left-[27%] -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900/80 border border-zinc-800 text-[10px] font-mono text-zinc-400">
            <Move className="w-3 h-3 text-zinc-300" />
            <span>DRAG TO SWING · CLICK TO FLIP</span>
          </div>
        </div>

        {/* Single Unified Centered Stage (Form positioned on the right half on desktop) */}
        <div className="pointer-events-none relative z-20 w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-8 xl:gap-12">
          <div className="hidden lg:block" />

          {/* Sign In / Create Account Form */}
          <div className="pointer-events-auto w-full flex justify-center py-6">
            <SnowCap block depth={8} overhang={2.5} radius={24} buildTime={8} className="w-full max-w-md justify-center">
              {children}
            </SnowCap>
          </div>
        </div>
      </div>
    </GlitterWarp>
  )
}
