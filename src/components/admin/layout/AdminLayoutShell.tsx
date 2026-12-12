'use client'

import React, { useState, useEffect, Suspense } from 'react'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { AdminSidebar, AdminNavBadgeCounts } from './AdminSidebar'
import { AdminHeader } from './AdminHeader'
import { AdminCommandPalette } from '../CommandPalette'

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
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false)

  // Global ⌘K / Ctrl+K keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsCommandPaletteOpen(prev => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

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
      <div className="flex-1 flex flex-col md:pl-64 min-w-0 relative">
        <div
          className="pointer-events-none fixed top-0 left-0 md:left-64 right-0 h-72 opacity-30 blur-[120px] z-0"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(139, 92, 246, 0.22), rgba(6, 182, 212, 0.08), transparent)'
          }}
        />
        <AdminHeader
          onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        />

        <main className="relative z-10 flex-1 p-4 sm:p-6 lg:p-8 max-w-[1400px] w-full mx-auto">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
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
    </div>
  )
}
