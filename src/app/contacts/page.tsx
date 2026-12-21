import type { Metadata } from 'next'
import Header from '@/components/Header'
import ContactsClient from './ContactsClient'

export const metadata: Metadata = {
  title: 'Important CU Student Contacts & Email IDs | Prevu',
  description:
    'Official Chandigarh University email IDs and helpline numbers for CU Mail login issues, CSE HODs, Associate Deans, fees, examination queries, DSW, and escalations.',
}

export default function ContactsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-prevu-bg">
      <Header />
      <ContactsClient />
    </div>
  )
}
