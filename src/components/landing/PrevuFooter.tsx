'use client'

import React from 'react'
import { Globe, Mail } from 'lucide-react'
import { WhatsAppIcon, InstagramIcon, RedditIcon } from '@/components/ui/SocialIcons'
import {
  WordmarkRevealFooter,
  type FooterColumn,
  type FooterOffice,
  type FooterSocial,
} from '@/components/ui/wordmark-reveal-footer'

const PREVU_COLUMNS: FooterColumn[] = [
  {
    title: 'Academic Vault',
    links: [
      { label: 'Question Papers (PYQs)', href: '/browse' },
      { label: 'Curated Study Notes', href: '#curriculum-study-material' },
      { label: 'Reappear & Remedial Vault', href: '#reappear-rescue' },
      { label: 'Exam Prep Workspace', href: '/exam-prep' },
      { label: 'All 8 Semesters Curriculum', href: '/subjects' },
    ],
  },
  {
    title: 'Student Workspace',
    links: [
      { label: 'Offline PWA Vault', href: '/vault' },
      { label: 'Study Planner & Countdown', href: '/study-planner' },
      { label: 'Peer Doubts & Bounties', href: '/requests' },
      { label: 'Hall of Fame Ranks', href: '/leaderboard' },
      { label: 'CU Important Contacts', href: '/contacts' },
      { label: 'Buy Prevu a Chai', href: '/support' },
    ],
  },
  {
    title: 'Community Channels',
    links: [
      { label: 'Prevu Website', href: 'https://prevu.prevu.workers.dev/', external: true },
      { label: 'WhatsApp Community', href: 'https://chat.whatsapp.com/I8GLpajPi397aWEhz61Vnt', external: true },
      { label: 'u/Prevu_CU', href: 'https://www.reddit.com/user/Prevu_CU/', external: true },
      { label: '@prevuoffical', href: 'https://www.instagram.com/prevuoffical/', external: true },
      { label: 'Upload & Earn Karma', href: '/upload' },
    ],
  },
]

const PREVU_OFFICES: FooterOffice[] = [
  { city: 'Chandigarh (IST)', timeZone: 'Asia/Kolkata' },
]

const PREVU_SOCIALS: FooterSocial[] = [
  {
    label: 'Prevu Website',
    href: 'https://prevu.prevu.workers.dev/',
    icon: <Globe aria-hidden="true" />,
  },
  {
    label: 'WhatsApp Community',
    href: 'https://chat.whatsapp.com/I8GLpajPi397aWEhz61Vnt',
    icon: <WhatsAppIcon aria-hidden="true" />,
  },
  {
    label: 'Prevu on Reddit',
    href: 'https://www.reddit.com/user/Prevu_CU/',
    icon: <RedditIcon aria-hidden="true" />,
  },
  {
    label: 'Prevu on Instagram',
    href: 'https://www.instagram.com/prevuoffical/',
    icon: <InstagramIcon aria-hidden="true" />,
  },
  {
    label: 'Email Prevu Support',
    href: 'mailto:prevucu@gmail.com',
    icon: <Mail aria-hidden="true" />,
  },
]

const PREVU_MARK = (
  <img
    src="/images/prevu-icon.svg"
    alt="PREVU logo"
    className="w-8 h-8 rounded-lg shadow-md shadow-emerald-500/20 select-none"
    draggable={false}
  />
)

export default function PrevuFooter() {
  return (
    <WordmarkRevealFooter
      wordmark="PREVU_"
      brand={{
        name: 'PREVU_',
        mark: PREVU_MARK,
        blurb:
          'Open-access engineering repository for Chandigarh University scholars. Designed and maintained by BE-CSE peers.',
        email: 'prevucu@gmail.com',
      }}
      columns={PREVU_COLUMNS}
      status={{ label: 'Vault Operational', tone: 'ok' }}
      offices={PREVU_OFFICES}
      socials={PREVU_SOCIALS}
      legalNote="Not officially affiliated with Chandigarh University administration."
      reflection
      reveal="inView"
    />
  )
}
