import { Suspense } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { Terminal, Globe, Upload } from 'lucide-react'
import { WhatsAppIcon, InstagramIcon, RedditIcon } from '@/components/ui/SocialIcons'
import Header from '@/components/Header'
import LandingPageContent from '@/components/LandingPageContent'
import RecentPapersSection from '@/components/landing/RecentPapersSection'
import LazyRoamingRobot from '@/components/mascot/LazyRoamingRobot'
import { getHomepageData } from '@/app/actions/homepage'

const KarmaAchieversSection = dynamic(() => import('@/components/landing/KarmaAchieversSection'))
const ThemeSelectorSection = dynamic(() => import('@/components/theme/ThemeSelectorSection'))
const CommunityAndFaqSection = dynamic(() => import('@/components/landing/CommunityAndFaqSection'))
const SocialHubSection = dynamic(() => import('@/components/landing/SocialHubSection'))

export default async function Home() {
  const homepageData = await getHomepageData()

  return (
    <div className="min-h-screen flex flex-col bg-[#010409] text-[#e6edf3] overflow-x-clip">
      <Header />
      
      {/* 1. Master Hero, Connected Git Spine, Live Real Stream & Real Metrics */}
      <LandingPageContent 
        stats={homepageData.stats}
        recentLogs={homepageData.recentLogs}
        topContributors={homepageData.topContributors}
        recentPeerReviews={homepageData.recentPeerReviews}
      />

      {/* 2. Fresh Vault Additions — Recent Paper Carousels */}
      <Suspense fallback={null}>
        <RecentPapersSection />
      </Suspense>

      {/* 3. Real Contributor Hall of Fame & Top Karma Achievers */}
      <KarmaAchieversSection />

      {/* 4. Compact Visual Theme Engine Workbench (10 Palettes) */}
      <ThemeSelectorSection />

      {/* 5. Consolidated FAQs, Community Channels & Feedback Box */}
      <CommunityAndFaqSection />

      {/* 6. Official Social Media & Community Channels Hub */}
      <SocialHubSection />

      {/* 5. GitHub-Style Academic Footer */}
      <footer className="py-12 border-t border-[#30363d]/60 relative overflow-hidden text-xs text-[#7d8590] bg-[#010409]">
        <div className="container mx-auto px-4 max-w-6xl 2xl:max-w-[1720px] space-y-10 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand Col */}
            <div className="space-y-3 md:col-span-1">
              <div className="flex items-center gap-2.5 font-bold text-white text-base">
                <div className="w-7 h-7 rounded-lg bg-[#238636] flex items-center justify-center text-white shadow-md shadow-[#238636]/30">
                  <Terminal className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-base font-extrabold tracking-tight font-mono">Prevu</span>
              </div>
              <p className="text-xs text-[#7d8590] leading-relaxed">
                Open-access engineering repository for Chandigarh University scholars. Designed and maintained by BE-CSE peers.
              </p>
              <div className="flex items-center gap-2 pt-1">
                <span className="w-2 h-2 rounded-full bg-[#238636] animate-pulse" />
                <span className="text-[11px] font-mono text-emerald-400 font-semibold">Vault Operational</span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <div className="font-mono text-[11px] font-bold uppercase text-white/80 tracking-widest mb-3">Academic Vault</div>
              <ul className="space-y-2 text-xs font-mono">
                <li><Link href="/browse" className="hover:text-emerald-400 transition-colors">Question Papers (PYQs)</Link></li>
                <li><Link href="#curriculum-study-material" className="hover:text-cyan-400 transition-colors">Curated Study Notes</Link></li>
                <li><Link href="#reappear-rescue" className="text-amber-400 hover:text-amber-300 font-bold transition-colors">Reappear &amp; Remedial Vault</Link></li>
                <li><Link href="/exam-prep" className="hover:text-emerald-400 transition-colors">Exam Prep Workspace</Link></li>
                <li><Link href="/subjects" className="hover:text-emerald-400 transition-colors">All 8 Semesters Curriculum</Link></li>
              </ul>
            </div>

            {/* Tools & Workspace */}
            <div>
              <div className="font-mono text-[11px] font-bold uppercase text-white/80 tracking-widest mb-3">Student Workspace</div>
              <ul className="space-y-2 text-xs font-mono">
                <li><Link href="/vault" className="hover:text-emerald-400 transition-colors">Offline PWA Vault</Link></li>
                <li><Link href="/study-planner" className="hover:text-emerald-400 transition-colors">Study Planner &amp; Countdown</Link></li>
                <li><Link href="/requests" className="hover:text-emerald-400 transition-colors">Peer Doubts &amp; Bounties</Link></li>
                <li><Link href="/leaderboard" className="hover:text-emerald-400 transition-colors">Hall of Fame Ranks</Link></li>
              </ul>
            </div>

            {/* Social & Connect */}
            <div>
              <div className="font-mono text-[11px] font-bold uppercase text-white/80 tracking-widest mb-3">Community Channels</div>
              <ul className="space-y-2.5 text-xs font-mono">
                <li>
                  <a href="https://prevu.prevu.workers.dev/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-cyan-400 transition-colors">
                    <Globe className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>Prevu Website</span>
                  </a>
                </li>
                <li>
                  <a href="https://chat.whatsapp.com/I8GLpajPi397aWEhz61Vnt" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-emerald-400 transition-colors">
                    <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>WhatsApp Community</span>
                  </a>
                </li>
                <li>
                  <a href="https://www.reddit.com/user/Prevu_CU/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-orange-400 transition-colors">
                    <RedditIcon className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                    <span>u/Prevu_CU</span>
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/prevuoffical/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-pink-400 transition-colors">
                    <InstagramIcon className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                    <span>@prevuoffical</span>
                  </a>
                </li>
                <li>
                  <Link href="/upload" className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors">
                    <Upload className="w-3.5 h-3.5 shrink-0" />
                    <span>Upload &amp; Earn Karma</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-[#30363d]/50 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-[#7d8590]">
            <p>© 2026 Prevu. Student-run academic initiative for Chandigarh University.</p>
            <p className="text-[#7d8590]/60">Not officially affiliated with Chandigarh University administration.</p>
          </div>
        </div>
      </footer>

      {/* Futuristic 3D-Style Roaming Robot Mascot (idle-deferred for mobile perf) */}
      <LazyRoamingRobot />
    </div>
  )
}
