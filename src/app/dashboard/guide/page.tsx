import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { ExternalLink, BookOpen, Sparkles } from 'lucide-react'

export const instant = false

const NOTION_WORKSPACE_URL =
  process.env.NEXT_PUBLIC_NOTION_GUIDE_URL ||
  'https://app.notion.com/p/Day-1-Night-Operations-HQ-3e5cb35c196d80a79e61d7f75cf0fd17?source=copy_link'

export default async function GuidePage() {
  const session = await auth()
  if (!session?.user?.email) redirect('/login')

  const notionUrl = NOTION_WORKSPACE_URL

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-extrabold tracking-tight text-white">
              Setup Guide &amp; Documentation
            </h1>
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/15 px-3 py-0.5 text-xs font-semibold text-indigo-300 border border-indigo-500/30">
              <Sparkles className="h-3 w-3" />
              <span>Operations HQ</span>
            </span>
          </div>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Complete onboarding guide embedded directly from Day 1 / Night Operations HQ
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={notionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/35 hover:-translate-y-0.5 transition-all no-underline"
          >
            <BookOpen className="h-4 w-4" />
            <span>Open in Notion</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Notion Iframe Container */}
      <div className="glass overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-light)] p-2 sm:p-4">
        {notionUrl ? (
          <div className="relative">
            <iframe
              src={notionUrl}
              title="Notion Workspace Setup Guide"
              className="w-full rounded-[var(--radius-lg)] border-none bg-white/[0.02]"
              style={{ minHeight: 'calc(100vh - 120px)' }}
              allow="fullscreen"
            />
          </div>
        ) : (
          <div
            className="flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-white/10 p-12 text-center"
            style={{ minHeight: 'calc(100vh - 120px)' }}
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-2xl text-[var(--text-muted)]">
              📖
            </div>
            <h2 className="text-lg font-semibold text-white">
              Guide link not configured yet
            </h2>
            <p className="mt-2 max-w-md text-sm text-[var(--text-muted)]">
              Set <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-white">NEXT_PUBLIC_NOTION_GUIDE_URL</code> in your environment to embed your live Notion workspace guide here.
            </p>
          </div>
        )}
      </div>

      {/* Direct launch tip */}
      <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] p-4 text-xs text-[var(--text-muted)]">
        <span>💡 For the best multi-column layout and editing experience in your workspace:</span>
        <a
          href={notionUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-400 hover:text-indigo-300 font-semibold no-underline inline-flex items-center gap-1"
        >
          <span>Launch Day 1 / Night Operations HQ</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  )
}
