import type { Metadata } from 'next'
import Header from '@/components/Header'
import SupportClient from './SupportClient'

export const metadata: Metadata = {
  title: 'Support Prevu — Buy Us a Chai',
  description:
    'Help keep Prevu 100% free, ad-free, and fast for Chandigarh University students by supporting domain, database, and hosting costs via zero-fee UPI.',
}

export default function SupportPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#010409] text-[#e6edf3] overflow-x-clip">
      <Header />
      <main className="flex-1">
        <SupportClient />
      </main>
    </div>
  )
}
