import { getAdminFeedbackList } from './actions'
import FeedbackInboxClient from './FeedbackInboxClient'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Feedback Inbox | Prevu Admin Studio',
  description: 'Review bug reports, ideas, and messages sent from the Prevu feedback widget.',
}

export default async function AdminFeedbackPage() {
  const items = await getAdminFeedbackList()
  return <FeedbackInboxClient initialItems={items} />
}
