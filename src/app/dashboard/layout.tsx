import Link from 'next/link'
import DashboardNav from '@/components/DashboardNav'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-[var(--bg-base)]">
      <DashboardNav />
      <main className="ml-64 flex-1 p-8">{children}</main>
    </div>
  )
}
