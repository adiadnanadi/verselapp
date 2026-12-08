import { redirect } from 'next/navigation'
import { getSessionUser } from '@/lib/auth'
import { isAdminEmail } from '@/lib/admin'
import { loadAdminStats } from '@/lib/admin-stats'
import { loadAdminUsers } from '@/lib/admin-users'
import { AdminStatsView } from '@/components/admin/admin-stats-view'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const session = await getSessionUser()
  if (!session || !isAdminEmail(session.email)) redirect('/')

  const [stats, users] = await Promise.all([loadAdminStats(), loadAdminUsers()])
  return <AdminStatsView stats={stats} users={users} email={session.email} />
}
