'use client'

import { useState, useRef, useEffect } from 'react'
import ScrollReveal from './ScrollReveal'

const sheetData: Record<string, React.ReactNode> = {
  log: (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse font-mono text-[0.8rem]">
        <thead>
          <tr>
            {['Inv #', 'Date', 'Client Name', 'GSTIN', 'Taxable', 'CGST', 'SGST', 'IGST', 'Total', 'Status'].map((h) => (
              <th key={h} className="border border-white/[0.04] bg-white/[0.04] px-3.5 py-3 text-left text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            { inv: 'INV-2026-001', date: '2026-04-05', client: 'Acme Digital Corp', gstin: '27AABCA1234F1Z5', taxable: '₹50,000', cgst: '₹4,500', sgst: '₹4,500', igst: '₹0', total: '₹59,000', status: 'Sent (PDF)', statusColor: 'var(--success)' },
            { inv: 'INV-2026-002', date: '2026-04-12', client: 'HyperScale Labs', gstin: '07AABCH5678K1Z2', taxable: '₹1,20,000', cgst: '₹0', sgst: '₹0', igst: '₹21,600', total: '₹1,41,600', status: 'Sent (PDF)', statusColor: 'var(--success)' },
            { inv: 'INV-2026-003', date: '2026-04-18', client: 'Zenith Creative', gstin: '27AACDZ9012L1Z9', taxable: '₹35,000', cgst: '₹3,150', sgst: '₹3,150', igst: '₹0', total: '₹41,300', status: 'Draft', statusColor: '#f59e0b' },
          ].map((row) => (
            <tr key={row.inv} className="transition-colors hover:bg-white/[0.02] [&>td]:text-[var(--text-primary)]">
              <td className="border border-white/[0.03] px-3.5 py-3 text-[var(--text-muted)]">{row.inv}</td>
              <td className="border border-white/[0.03] px-3.5 py-3 text-[var(--text-muted)]">{row.date}</td>
              <td className="border border-white/[0.03] px-3.5 py-3 text-[var(--text-muted)]">{row.client}</td>
              <td className="border border-white/[0.03] px-3.5 py-3 text-[var(--text-muted)]">{row.gstin}</td>
              <td className="border border-white/[0.03] px-3.5 py-3 text-[var(--text-muted)]">{row.taxable}</td>
              <td className="border border-white/[0.03] px-3.5 py-3 text-[var(--text-muted)]">{row.cgst}</td>
              <td className="border border-white/[0.03] px-3.5 py-3 text-[var(--text-muted)]">{row.sgst}</td>
              <td className="border border-white/[0.03] px-3.5 py-3 text-[var(--text-muted)]">{row.igst}</td>
              <td className="border border-white/[0.03] px-3.5 py-3 text-[var(--text-muted)]">{row.total}</td>
              <td className="border border-white/[0.03] px-3.5 py-3" style={{ color: row.statusColor }}>{row.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
  gen: (
    <div className="rounded-[var(--radius-md)] border border-white/6 bg-white/[0.02] p-7">
      <div className="mb-4 text-[0.95rem] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
        INVOICE_GEN Automated Issue Form
      </div>
      <div className="grid grid-cols-3 gap-4 text-[0.82rem] max-md:grid-cols-1">
        {[
          ['Client ID:', 'CLI-001 (Acme)'],
          ['Description:', 'UI/UX System Design'],
          ['HSN/SAC:', '998311'],
          ['Quantity:', '1'],
          ['Rate:', '₹50,000'],
          ['GST Rate:', '18% (Auto-Split)', true],
        ].map(([label, val, isGreen]) => (
          <div key={label as string}>
            <span className="text-[var(--text-subtle)]">{label} </span>
            <strong className={isGreen ? 'text-[var(--success)]' : 'text-[var(--text-primary)]'}>{val}</strong>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-4 py-2 text-[0.78rem] font-semibold text-[var(--primary)]">
          Action: Menu → Issue &amp; Log Invoice
        </span>
        <span className="flex items-center text-[0.78rem] text-[var(--success)]">
          ✓ Generates PDF + Logs Row + Updates Next Inv #
        </span>
      </div>
    </div>
  ),
  dash: (
    <DashStatGrid />
  ),
  tpl: (
    <div className="rounded-[var(--radius-md)] border border-white/8 p-7 text-[0.88rem]">
      <div className="flex flex-wrap justify-between gap-4 border-b border-white/6 pb-4">
        <div>
          <strong className="text-[1.1rem] text-[var(--text-primary)]">TAX INVOICE</strong>
          <br />
          <span className="text-[0.85rem] text-[var(--text-subtle)]">Supplier: Bhavesh Singh (Veyo)</span>
        </div>
        <div className="text-right">
          <span className="text-[var(--text-primary)]">Invoice: INV-2026-001</span>
          <br />
          <span className="text-[0.85rem] text-[var(--text-subtle)]">Place of Supply: 27-Maharashtra</span>
        </div>
      </div>
      <div className="mt-4 text-[0.82rem] leading-[1.65] text-[var(--text-subtle)]">
        Clean unmerged-cell template structured for Drive PDF exporter. Eliminates Apps Script table alignment glitches.
      </div>
    </div>
  ),
  gstr1: (
    <div className="overflow-x-auto rounded-[var(--radius-md)] border border-white/6 bg-black/25 p-6 font-mono text-[0.78rem] text-[var(--text-muted)]">
      <pre className="m-0 leading-[1.7]">{`{
  `}<span className="text-[var(--secondary)]">&quot;gstin&quot;</span>{`: `}<span className="text-[var(--success)]">&quot;27XXXXX1234F1Z5&quot;</span>{`,
  `}<span className="text-[var(--secondary)]">&quot;fp&quot;</span>{`: `}<span className="text-[var(--success)]">&quot;042026&quot;</span>{`,
  `}<span className="text-[var(--secondary)]">&quot;b2b&quot;</span>{`: [
    {
      `}<span className="text-[var(--secondary)]">&quot;ctin&quot;</span>{`: `}<span className="text-[var(--success)]">&quot;07AABCH5678K1Z2&quot;</span>{`,
      `}<span className="text-[var(--secondary)]">&quot;inv&quot;</span>{`: [
        {
          `}<span className="text-[var(--secondary)]">&quot;inum&quot;</span>{`: `}<span className="text-[var(--success)]">&quot;INV-2026-002&quot;</span>{`,
          `}<span className="text-[var(--secondary)]">&quot;idt&quot;</span>{`: `}<span className="text-[var(--success)]">&quot;12-04-2026&quot;</span>{`,
          `}<span className="text-[var(--secondary)]">&quot;val&quot;</span>{`: `}<span className="text-amber-500">141600.0</span>{`,
          `}<span className="text-[var(--secondary)]">&quot;pos&quot;</span>{`: `}<span className="text-[var(--success)]">&quot;07&quot;</span>{`,
          `}<span className="text-[var(--secondary)]">&quot;rchrg&quot;</span>{`: `}<span className="text-[var(--success)]">&quot;N&quot;</span>{`,
          `}<span className="text-[var(--secondary)]">&quot;itms&quot;</span>{`: [...]
        }
      ]
    }
  ]
}`}</pre>
    </div>
  ),
}

function DashStatGrid() {
  const ref = useRef<HTMLDivElement>(null)
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animated) {
            setAnimated(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.3 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [animated])

  return (
    <div ref={ref} className="grid grid-cols-3 gap-4 max-md:grid-cols-1">
      {[
        { label: 'Total Revenue (B2B)', value: 205000, prefix: '₹', color: 'text-[var(--text-primary)]' },
        { label: 'Total GST Collected', value: 36900, prefix: '₹', color: 'text-[var(--success)]' },
        { label: 'Sec 44ADA Presumptive (50%)', value: 102500, prefix: '₹', color: 'text-[var(--text-primary)]' },
      ].map((stat) => (
        <div key={stat.label} className="rounded-[var(--radius-md)] border border-[var(--border-light)] bg-white/[0.03] p-7">
          <div className="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-[var(--text-subtle)]">
            {stat.label}
          </div>
          <div className={`mt-2 text-[2rem] font-extrabold tracking-[-0.03em] ${stat.color}`} style={{ fontVariantNumeric: 'tabular-nums' }}>
            <AnimatedCounter target={stat.value} prefix={stat.prefix} animated={animated} />
          </div>
        </div>
      ))}
    </div>
  )
}

function AnimatedCounter({ target, prefix, animated }: { target: number; prefix: string; animated: boolean }) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!animated) return
    const duration = 1500
    const start = performance.now()

    function tick(now: number) {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.floor(target * eased))
      if (progress < 1) requestAnimationFrame(tick)
      else setValue(target)
    }
    requestAnimationFrame(tick)
  }, [animated, target])

  return <>{prefix}{value.toLocaleString('en-IN')}</>
}

const tabs = [
  { key: 'log', label: 'INVOICE_LOG' },
  { key: 'gen', label: 'INVOICE_GEN' },
  { key: 'dash', label: 'DASHBOARD' },
  { key: 'tpl', label: 'TEMPLATE_INVOICE' },
  { key: 'gstr1', label: 'GSTR1_EXPORT' },
]

export default function SheetPreview() {
  const [activeTab, setActiveTab] = useState('log')
  const [fadeKey, setFadeKey] = useState(0)

  const switchTab = (key: string) => {
    setActiveTab(key)
    setFadeKey((k) => k + 1)
  }

  return (
    <section className="py-[120px] max-md:py-20" id="sheet-demo">
      <div className="relative z-[2] mx-auto max-w-[1200px] px-6">
        <ScrollReveal>
          <div className="mb-20 text-center">
            <span className="mb-6 inline-block rounded-full border border-indigo-500/20 bg-indigo-500/6 px-[18px] py-2 text-[0.75rem] font-bold uppercase tracking-[0.15em] text-[var(--primary)]">
              Architecture
            </span>
            <h2 className="mb-4 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--text-primary)] max-md:text-[clamp(1.8rem,5vw,2.5rem)]">
              Built Across 7 Production Tabs
            </h2>
            <p className="mx-auto max-w-[600px] text-[1.1rem] font-normal text-[var(--text-muted)]">
              Click through the tabs below to see how data flows from invoice issuance to log, dashboard, and government offline tool exports.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="glass overflow-hidden rounded-[var(--radius-xl)]">
            {/* Window bar */}
            <div className="flex items-center justify-between border-b border-[var(--border-med)] bg-white/[0.04] px-6 py-4">
              <div className="flex gap-2">
                <div className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <div className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <div className="h-3 w-3 rounded-full bg-[#28c840]" />
              </div>
              <div className="font-mono text-[0.8rem] text-[var(--text-subtle)]">
                IndieOS Invoicing Engine · Real-Time Google Sheet Sync
              </div>
              <div className="w-10" />
            </div>

            {/* Tab navigation */}
            <div className="flex overflow-x-auto border-b border-[var(--border-med)] bg-white/[0.02]" style={{ WebkitOverflowScrolling: 'touch' }}>
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => switchTab(tab.key)}
                  className={`cursor-pointer whitespace-nowrap border-r border-b-2 border-r-[var(--border-light)] bg-none px-6 py-3.5 font-mono text-[0.8rem] font-semibold tracking-[0.02em] transition-all
                    ${
                      activeTab === tab.key
                        ? 'border-b-[var(--primary)] bg-indigo-500/6 text-[var(--primary)]'
                        : 'border-b-transparent text-[var(--text-subtle)] hover:bg-white/[0.02] hover:text-[var(--text-muted)]'
                    }
                  `}
                  style={{ fontFamily: "'SF Mono', SFMono-Regular, ui-monospace, monospace" }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div
              key={fadeKey}
              className="min-h-[300px] p-8 text-left"
              style={{ animation: 'fadeTab 0.4s var(--smooth)' }}
            >
              {sheetData[activeTab]}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
