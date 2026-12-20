'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import SunMoonThemeToggle from '@/components/ui/sun-moon-theme-toggle'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="pointer-events-none fixed top-4 right-4 left-4 z-[1000] flex justify-center">
      <nav
        className={`pointer-events-auto relative flex w-full max-w-[1080px] items-center justify-between gap-5 overflow-hidden rounded-full transition-all duration-500
          ${
            scrolled
              ? 'px-5 py-2 pl-5'
              : 'px-3 py-2.5 pl-[22px]'
          }
        `}
        style={{
          background: scrolled
            ? 'linear-gradient(180deg, rgba(15, 20, 32, 0.88) 0%, rgba(10, 14, 24, 0.92) 100%)'
            : 'linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(225, 235, 248, 0.05) 45%, rgba(160, 185, 215, 0.02) 100%)',
          backdropFilter: 'blur(36px) saturate(190%)',
          WebkitBackdropFilter: 'blur(36px) saturate(190%)',
          border: `1px solid ${scrolled ? 'rgba(255, 255, 255, 0.14)' : 'rgba(255, 255, 255, 0.18)'}`,
          boxShadow: scrolled
            ? '0 24px 60px -10px rgba(0, 0, 0, 0.75), inset 0 1px 1px 0 rgba(255, 255, 255, 0.35), inset 0 -1px 1px 0 rgba(255, 255, 255, 0.05)'
            : '0 20px 48px -12px rgba(0, 0, 0, 0.55), 0 8px 20px -4px rgba(15, 23, 42, 0.4), inset 0 1.5px 1px 0 rgba(255, 255, 255, 0.5), inset 0 -1px 1px 0 rgba(255, 255, 255, 0.08), 0 0 0 1px rgba(255, 255, 255, 0.04)',
        }}
      >
        {/* Specular gloss line */}
        <span
          className="pointer-events-none absolute top-0 left-[12%] right-[12%] h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.75) 50%, transparent)',
          }}
        />

        <Link href="#" className="flex shrink-0 items-center gap-3 no-underline">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-[9px] text-[0.88rem] font-extrabold text-white"
            style={{
              background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.25) 0%, rgba(59, 130, 246, 0.3) 100%)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 4px 14px rgba(59, 130, 246, 0.25), inset 0 1px 1px rgba(255, 255, 255, 0.5)',
            }}
          >
            I
          </div>
          <span className="text-[1.1rem] font-bold tracking-tight text-slate-100">
            IndieOS
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex" style={{ listStyle: 'none' }}>
          {[
            { href: '#features', label: 'Features' },
            { href: '#calculator', label: 'Calculator' },
            { href: '#workspace', label: 'Workspace' },
            { href: '#sheet-demo', label: 'Architecture' },
            { href: '#pricing', label: 'Pricing' },
            { href: '#faq', label: 'FAQ' },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-full px-3.5 py-1.5 text-[0.84rem] font-medium text-[var(--text-muted)] no-underline transition-all duration-250 hover:bg-white/8 hover:text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <SunMoonThemeToggle size={34} sky={true} />

          <Link
            href="/login"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[0.82rem] font-medium text-white no-underline transition-all duration-200 hover:bg-white/10 hover:border-white/20"
          >
            Sign In
          </Link>

          <Link
            href="/dashboard"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-5 py-2 text-[0.82rem] font-semibold text-white no-underline transition-all duration-350"
            style={{
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              boxShadow: '0 4px 18px rgba(37, 99, 235, 0.38), inset 0 1px 1px rgba(255, 255, 255, 0.4)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)'
              e.currentTarget.style.boxShadow = '0 8px 26px rgba(37, 99, 235, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.5)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = ''
              e.currentTarget.style.boxShadow = '0 4px 18px rgba(37, 99, 235, 0.38), inset 0 1px 1px rgba(255, 255, 255, 0.4)'
            }}
          >
            Open Dashboard
          </Link>
        </div>
      </nav>
    </div>
  )
}
