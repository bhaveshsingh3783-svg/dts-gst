'use client'

export default function SignOutButton() {
  return (
    <form action="/api/auth/signout" method="POST" className="w-full">
      <button
        type="submit"
        className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-4 py-2.5 text-left text-sm font-medium text-[var(--text-muted)] transition-colors hover:bg-white/5 hover:text-white active:scale-[0.98]"
      >
        <span className="text-base opacity-70">🚪</span>
        <span>Sign Out</span>
      </button>
    </form>
  )
}
