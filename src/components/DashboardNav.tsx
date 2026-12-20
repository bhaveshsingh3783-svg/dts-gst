'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import SignOutButton from './SignOutButton'

interface UserSession {
  name?: string | null
  email?: string | null
  image?: string | null
}

const navItems = [
  { href: '/dashboard', label: 'Overview', icon: '⊞' },
  { href: '/dashboard/invoice', label: 'New Invoice', icon: '⊕' },
  { href: '/dashboard/guide', label: 'Guide', icon: '📖' },
  { href: '/dashboard/onboarding', label: 'Setup', icon: '⚙' },
]

export default function DashboardNav() {
  const pathname = usePathname()
  const [user, setUser] = useState<UserSession | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true
    fetch('/api/auth/session')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (isMounted && data?.user) {
          setUser(data.user)
        }
      })
      .catch(() => {})
      .finally(() => {
        if (isMounted) setLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [])

  const initial = user?.name ? user.name.charAt(0).toUpperCase() : user?.email ? user.email.charAt(0).toUpperCase() : 'U'

  return (
    <aside className="fixed top-0 left-0 z-40 flex h-screen w-64 flex-col border-r border-[var(--border-light)] bg-[var(--bg-surface)] p-6">
      <Link href="/dashboard" className="mb-8 flex items-center gap-3 text-lg font-bold tracking-tight text-white no-underline">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-sm font-black text-white shadow-[0_2px_10px_rgba(99,102,241,0.3)]">
          I
        </div>
        IndieOS
      </Link>

      <nav className="flex flex-1 flex-col gap-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all no-underline ${
                isActive
                  ? 'bg-[var(--primary)] text-white shadow-lg shadow-indigo-500/25'
                  : 'text-[var(--text-muted)] hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-3 border-t border-[var(--border-light)] pt-4">
        {/* User Profile Card */}
        <div className="flex items-center gap-3 rounded-xl bg-white/[0.03] p-2.5">
          {user?.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.image}
              alt={user.name || 'User avatar'}
              className="h-9 w-9 rounded-full object-cover border border-white/10"
            />
          ) : (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-xs font-bold text-white shadow-inner">
              {loading ? '...' : initial}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <div className="truncate text-xs font-semibold text-white">
              {loading ? 'Loading...' : user?.name || 'Authorized User'}
            </div>
            <div className="truncate text-[0.7rem] text-[var(--text-muted)]">
              {loading ? '...' : user?.email || 'Signed in'}
            </div>
          </div>
        </div>

        {/* Reusable Sign Out Button */}
        <SignOutButton />
      </div>
    </aside>
  )
}
