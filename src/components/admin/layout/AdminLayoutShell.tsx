'use client'

import React, { useState, useEffect, Suspense, useRef } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { AdminSidebar, AdminNavBadgeCounts } from './AdminSidebar'
import { AdminHeader } from './AdminHeader'
import { AdminCommandPalette } from '../CommandPalette'
import { KeyboardShortcutsModal } from '../ui/KeyboardShortcutsModal'

interface AdminLayoutShellProps {
  children: React.ReactNode
  adminEmail: string
  adminRole: string
  badgeCounts: AdminNavBadgeCounts
  searchPapers: Array<{ id: string; title: string; code: string; year?: number }>
  searchUsers: Array<{ id: string; name: string; username?: string; email?: string; student_uid?: string }>
}

export function AdminLayoutShell({
  children,
  adminEmail,
  adminRole,
  badgeCounts,
  searchPapers,
  searchUsers
}: AdminLayoutShellProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false)
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false)
  const gPressedAt = useRef<number>(0)

  // Global ⌘K, ?, and G-chord keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsCommandPaletteOpen(prev => !prev)
        return
      }
      if (e.key === 'Escape') {
        setIsShortcutsOpen(false)
        return
      }
      const target = e.target as HTMLElement | null
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return

      if (e.key === '?') {
        e.preventDefault()
        setIsShortcutsOpen(prev => !prev)
        return
      }

      const key = e.key.toLowerCase()
      if (key === 'g') {
        gPressedAt.current = Date.now()
        return
      }
      if (Date.now() - gPressedAt.current < 900) {
        const routes: Record<string, string> = {
          d: '/admin/dashboard',
          a: '/admin/analytics',
          p: '/admin/papers',
          m: '/admin/moderation',
          u: '/admin/users',
          f: '/admin/feedback',
        }
        if (routes[key]) {
          gPressedAt.current = 0
          router.push(routes[key])
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [router])

  return (
    <div className="min-h-screen bg-prevu-bg text-prevu-text flex">
      {/* Persistent Sidebar */}
      <Suspense fallback={null}>
        <AdminSidebar
          adminEmail={adminEmail}
          adminRole={adminRole}
          badgeCounts={badgeCounts}
          isOpenMobile={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />
      </Suspense>

      {/* Main Content Area with Desktop Sidebar offset */}
      <div className="flex-1 flex flex-col md:pl-64 min-w-0 relative bg-[radial-gradient(rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:24px_24px]">
        <div
          className="pointer-events-none fixed top-0 left-0 md:left-64 right-0 h-80 opacity-40 blur-[120px] z-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 50% at 30% 0%, rgba(16, 185, 129, 0.22), transparent 70%), radial-gradient(ellipse 45% 45% at 75% 0%, rgba(5, 150, 105, 0.14), transparent 70%)',
          }}
        />
        <AdminHeader
          onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
          onOpenShortcuts={() => setIsShortcutsOpen(true)}
          badgeCounts={badgeCounts}
        />

        <main className="relative z-10 flex-1 p-4 sm:p-6 lg:p-7 pb-12 max-w-[1480px] w-full mx-auto">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        </main>
      </div>

      {/* Global ⌘K Command Center */}
      <AdminCommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        papers={searchPapers}
        users={searchUsers}
      />

      {/* Keyboard Shortcuts Guide (?) */}
      <KeyboardShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />
    </div>
  )
}
