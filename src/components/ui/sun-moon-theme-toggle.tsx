'use client'

import React, { forwardRef, useState, useEffect } from 'react'

export interface SunMoonThemeToggleProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onToggle'> {
  size?: number
  duration?: number
  sky?: boolean
  onToggle?: (isDark: boolean) => void
}

export const SunMoonThemeToggle = forwardRef<HTMLButtonElement, SunMoonThemeToggleProps>(
  ({ size = 38, duration = 600, sky = true, className = '', onToggle, onClick, ...props }, ref) => {
    const [isDark, setIsDark] = useState(true)

    useEffect(() => {
      // Check existing theme or system preference
      const isHtmlDark = document.documentElement.classList.contains('dark') || !document.documentElement.classList.contains('light')
      setIsDark(isHtmlDark)
    }, [])

    const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
      const nextDark = !isDark
      setIsDark(nextDark)

      if (nextDark) {
        document.documentElement.classList.add('dark')
        document.documentElement.classList.remove('light')
        document.documentElement.setAttribute('data-theme', 'dark')
      } else {
        document.documentElement.classList.add('light')
        document.documentElement.classList.remove('dark')
        document.documentElement.setAttribute('data-theme', 'light')
      }

      onToggle?.(nextDark)
      onClick?.(e)
    }

    return (
      <button
        ref={ref}
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? 'Switch to Day mode' : 'Switch to Night mode'}
        title={isDark ? 'Switch to Day mode' : 'Switch to Night mode'}
        className={`relative inline-flex items-center justify-center cursor-pointer rounded-full p-1.5 transition-all overflow-hidden ${
          sky
            ? isDark
              ? 'bg-slate-900/80 border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.25)]'
              : 'bg-amber-100/90 border border-amber-400/50 shadow-[0_0_15px_rgba(251,191,36,0.3)]'
            : 'hover:bg-white/10'
        } ${className}`}
        style={{
          width: size,
          height: size,
        }}
        {...props}
      >
        {/* Sky Background with subtle stars or clouds */}
        {sky && (
          <div className="pointer-events-none absolute inset-0 transition-opacity duration-500">
            {isDark ? (
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-indigo-950 to-slate-900 opacity-90">
                <span className="absolute top-1.5 left-2 h-0.5 w-0.5 rounded-full bg-white opacity-70 animate-pulse" />
                <span className="absolute bottom-2 right-2.5 h-0.5 w-0.5 rounded-full bg-cyan-200 opacity-80" />
              </div>
            ) : (
              <div className="absolute inset-0 bg-gradient-to-tr from-sky-400 via-amber-200 to-sky-200 opacity-90" />
            )}
          </div>
        )}

        {/* Animated Sun / Moon SVG */}
        <div
          className="relative z-10 flex items-center justify-center transition-transform duration-500 ease-out"
          style={{
            transform: isDark ? 'rotate(0deg)' : 'rotate(180deg)',
          }}
        >
          {isDark ? (
            /* Crescent Moon */
            <svg
              className="text-amber-200 drop-shadow-[0_0_8px_rgba(253,230,138,0.5)] transition-all duration-500"
              style={{ width: size * 0.55, height: size * 0.55 }}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
            </svg>
          ) : (
            /* Golden Sun */
            <svg
              className="text-amber-500 drop-shadow-[0_0_10px_rgba(245,158,11,0.6)] transition-all duration-500"
              style={{ width: size * 0.6, height: size * 0.6 }}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z" />
            </svg>
          )}
        </div>
      </button>
    )
  }
)

SunMoonThemeToggle.displayName = 'SunMoonThemeToggle'
export default SunMoonThemeToggle
