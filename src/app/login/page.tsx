import { signIn } from '@/lib/auth'
import ConstellationBackground from '@/components/landing/ConstellationBackground'
import Link from 'next/link'
import { AuthError } from 'next-auth'
import { redirect } from 'next/navigation'

export const instant = false

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string | string[] }>
}) {
  const hasGoogleCreds = Boolean(
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
  )
  const { error } = await searchParams

  async function premiumSignIn(formData: FormData) {
    'use server'

    try {
      await signIn('premium-login', {
        email: formData.get('email'),
        password: formData.get('password'),
        redirectTo: '/dashboard',
      })
    } catch (error) {
      if (error instanceof AuthError) {
        redirect('/login?error=credentials')
      }
      throw error
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--bg-base)]">
      {/* Interactive constellation canvas in background */}
      <ConstellationBackground />

      {/* Login card */}
      <div className="glass relative z-[1] mx-4 w-full max-w-md rounded-[var(--radius-xl)] p-10 text-center shadow-[0_24px_64px_-12px_rgba(0,0,0,0.6),0_0_50px_-15px_rgba(99,102,241,0.25)]">
        <Link href="/" className="inline-block">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-2xl font-black text-white shadow-[0_4px_20px_rgba(99,102,241,0.4)]">
            I
          </div>
        </Link>
        <h1 className="mb-2 text-2xl font-bold tracking-tight text-white">
          Sign In or Sign Up
        </h1>
        <p className="mb-8 text-sm text-[var(--text-muted)]">
          Access your compliance dashboard on any device with Google.
        </p>

        <form action={premiumSignIn} className="mb-4 space-y-3 text-left">
          <label className="block text-xs font-medium text-[var(--text-muted)]">
            Premium account email
            <input
              name="email"
              type="email"
              autoComplete="username"
              required
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--primary)]"
              placeholder="you@example.com"
            />
          </label>
          <label className="block text-xs font-medium text-[var(--text-muted)]">
            Password
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--primary)]"
              placeholder="Enter your password"
            />
          </label>
          <button
            type="submit"
            className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0"
          >
            Sign in to premium account
          </button>
        </form>

        {error === 'credentials' && (
          <p role="alert" className="mb-4 text-sm text-red-300">
            The email or password is incorrect.
          </p>
        )}

        {hasGoogleCreds ? (
          <form
            action={async () => {
              'use server'
              await signIn('google', { redirectTo: '/dashboard' })
            }}
          >
            <button
              type="submit"
              className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-gray-900 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-gray-100 hover:shadow-xl active:translate-y-0"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Continue with Google (Sign In / Sign Up)
            </button>
          </form>
        ) : (
          <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-200">
            Google OAuth keys are not set in <code>.env</code> yet. Use your premium account email and password above, or configure Google sign in.
          </div>
        )}

        <p className="mt-6 text-xs text-[var(--text-subtle)]">
          By signing in, you agree to our{' '}
          <Link href="/legal.html" className="text-[var(--text-muted)] underline hover:text-white">
            Terms &amp; Policies
          </Link>
        </p>
      </div>
    </div>
  )
}
