import dynamic from 'next/dynamic'
import Header from '@/components/Header'
import LandingPageContent from '@/components/LandingPageContent'
import FloatingChaiTab from '@/components/landing/FloatingChaiTab'
import PrevuFooter from '@/components/landing/PrevuFooter'
import { getHomepageData } from '@/app/actions/homepage'

const KarmaAchieversSection = dynamic(() => import('@/components/landing/KarmaAchieversSection'))
const CommunityAndFaqSection = dynamic(() => import('@/components/landing/CommunityAndFaqSection'))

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

      {/* 2. Real Contributor Hall of Fame & Top Karma Achievers */}
      <KarmaAchieversSection />

      {/* 3. Consolidated FAQs, Community Channels & Support */}
      <CommunityAndFaqSection />

      {/* 4. Giant Wordmark Reveal Footer with Reflection, Status & Local Time */}
      <PrevuFooter />
      {/* Floating right-edge Buy a Chai tab */}
      <FloatingChaiTab />
    </div>
  )
}
