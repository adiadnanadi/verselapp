import { redirect } from 'next/navigation'
import { getSessionUser } from '@/lib/auth'
import { isAdminEmail } from '@/lib/admin'
import { APP_URL, isEmailConfigured } from '@/lib/mailer'
import { getBroadcastSummary } from '@/lib/broadcast'
import { loadAdminStats } from '@/lib/admin-stats'
import { loadAdminUsers } from '@/lib/admin-users'
import { AdminStatsView } from '@/components/admin/admin-stats-view'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const session = await getSessionUser()
  if (!session || !isAdminEmail(session.email)) redirect('/')

  const [stats, users, broadcastSummary] = await Promise.all([
    loadAdminStats(),
    loadAdminUsers(),
    getBroadcastSummary(),
  ])
  return (
    <AdminStatsView
      stats={stats}
      users={users}
      email={session.email}
      emailConfigured={isEmailConfigured()}
      broadcastSummary={broadcastSummary}
      appUrl={APP_URL}
    />
  )
}
