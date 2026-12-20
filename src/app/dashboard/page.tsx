import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { getUserByEmail, getUserInvoices } from '@/lib/db'
import DashboardOverview from '@/components/dashboard/DashboardOverview'

export const instant = false

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user?.email) redirect('/login')

  const user = await getUserByEmail(session.user.email)
  const invoices = await getUserInvoices(session.user.email)

  return (
    <div className="mx-auto max-w-6xl py-2">
      <DashboardOverview
        user={user}
        userEmail={session.user.email}
        userName={session.user.name || 'Bhavesh Singh'}
        initialInvoices={invoices}
      />
    </div>
  )
}
