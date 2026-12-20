import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { getUserByEmail } from '@/lib/db'
import Link from 'next/link'
import { BookOpen, ExternalLink } from 'lucide-react'

export const instant = false

export default async function OnboardingPage() {
  const session = await auth()
  if (!session?.user?.email) redirect('/login')

  const user = await getUserByEmail(session.user.email)

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-2 text-3xl font-bold tracking-tight text-white">Setup Guide &amp; Resources</h1>
      <p className="mb-8 text-[var(--text-muted)]">
        Follow these steps to get your IndieOS Universal Invoicing Engine and bonuses fully operational.
      </p>

      <div className="space-y-4">
        {/* Step 1: License */}
        <div className="glass rounded-[var(--radius-lg)] p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-sm font-bold text-white">
              1
            </div>
            <div>
              <h3 className="font-bold text-white">Dashboard Access</h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Your account has access to the full live Google Sheets invoicing workspace.
              </p>
            </div>
          </div>
        </div>

        {/* Step 2: Google Sheet Workspace */}
        <div className="glass rounded-[var(--radius-lg)] p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-sm font-bold text-white">
              2
            </div>
            <div>
              <h3 className="font-bold text-white">Google Sheet Workspace</h3>
              <p className="mt-1 text-sm text-[var(--text-muted)] leading-relaxed">
                {user?.sheet_id
                  ? 'Your personal workspace is linked. Invoices created from this dashboard are appended directly to your Sheet in real time.'
                  : 'Your personal Google Sheet workspace will be created automatically when you submit your first invoice. All data stays in YOUR Drive. We never store or transmit your financial data on our servers.'}
              </p>
              {user?.sheet_id && (
                <a
                  href={`https://docs.google.com/spreadsheets/d/${user.sheet_id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:underline"
                >
                  Open Your Google Sheet Workspace <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Step 3: Bonus Notion Workspace Template */}
        <div className="glass rounded-[var(--radius-lg)] p-6 border-indigo-500/20">
          <div className="flex items-start gap-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 text-sm font-bold text-white">
              3
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-white">Bonus: Notion Business Workspace Template</h3>
                <span className="rounded-full bg-indigo-500/20 px-2.5 py-0.5 text-[0.7rem] font-bold text-indigo-300">
                  Included Free
                </span>
              </div>
              <p className="mt-1 text-sm text-[var(--text-muted)] leading-relaxed">
                Access the <strong>Day 1 / Night Operations HQ</strong> Notion workspace template. It organizes your client CRM, pipeline, operational SOPs, and project tracking alongside your Google Sheet invoice engine.
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <Link
                  href="/dashboard/guide"
                  className="inline-flex items-center gap-2 rounded-full bg-indigo-600/20 border border-indigo-500/40 px-4 py-1.5 text-xs font-semibold text-indigo-300 hover:bg-indigo-600/30 transition-colors no-underline"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Open Notion Guide Page</span>
                </Link>
                <a
                  href="https://app.notion.com/p/Day-1-Night-Operations-HQ-3e5cb35c196d80a79e61d7f75cf0fd17?source=copy_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-white transition-colors"
                >
                  <span>Open in Notion</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Step 4: Tax Checklist */}
        <div className="glass rounded-[var(--radius-lg)] p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-sm font-bold text-white">
              4
            </div>
            <div>
              <h3 className="font-bold text-white">Tax Checklist &amp; Statutory Compliance</h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Review GST thresholds, quarterly advance tax schedules, and Section 44ADA presumptive rules for eligible professionals.
              </p>
            </div>
          </div>
        </div>

        {/* Step 5: Direct Support */}
        <div className="glass rounded-[var(--radius-lg)] p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-sm font-bold text-white">
              5
            </div>
            <div>
              <h3 className="font-bold text-white">Direct Founder Support</h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Need help with Google Drive permissions or invoice customization? Reach out directly.
              </p>
              <div className="mt-3 flex flex-wrap gap-3 text-sm">
                <a href="mailto:support@veyo.shop" className="text-[var(--primary)] no-underline hover:underline">
                  support@veyo.shop
                </a>
                <span className="text-[var(--text-subtle)]">·</span>
                <a href="mailto:bhaveshsingh3783@gmail.com" className="text-[var(--text-muted)] no-underline hover:underline">
                  bhaveshsingh3783@gmail.com
                </a>
                <span className="text-[var(--text-subtle)]">·</span>
                <a href="tel:+918269622993" className="text-[var(--success)] no-underline hover:underline">
                  +91 8269622993
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
