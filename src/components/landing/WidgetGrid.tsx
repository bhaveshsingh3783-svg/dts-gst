'use client'

import { useState, useEffect, useMemo } from 'react'
import DraggableWidgetGrid, { type WidgetItem } from '../../../components/ui/draggable-widget-grid'
import ScrollReveal from './ScrollReveal'

/* ── Mock heatmap component ── */
function Heatmap() {
  const rows = useMemo(() => {
    return Array.from({ length: 5 }, (_, r) =>
      Array.from({ length: 32 }, (_, c) => {
        const seed = ((r + 1) * 37 + (c + 1) * 73) % 100
        return seed / 100
      })
    )
  }, [])

  return (
    <div>
      {rows.map((row, r) => (
        <div key={r} className="mb-[3px] grid gap-[2.5px]" style={{ gridTemplateColumns: 'repeat(32, 1fr)' }}>
          {row.map((rnd, c) => {
            let level = ''
            if (rnd > 0.85) level = 'bg-sky-400'
            else if (rnd > 0.6) level = 'bg-blue-500/70'
            else if (rnd > 0.35) level = 'bg-blue-500/45'
            else if (rnd > 0.15) level = 'bg-blue-500/25'
            else level = 'bg-white/5'
            return <span key={c} className={`aspect-square rounded-[2px] ${level}`} />
          })}
        </div>
      ))}
    </div>
  )
}

/* ── Sparkline bars ── */
function Sparkline() {
  const heights = [40, 55, 45, 70, 60, 80, 65, 75, 90, 85, 70, 95, 88, 100]
  return (
    <div className="flex h-12 items-end gap-1">
      {heights.map((h, i) => (
        <span
          key={i}
          className={`flex-1 rounded-full transition-all duration-400 ${i === heights.length - 1 ? 'bg-blue-500' : 'bg-white/12'}`}
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  )
}

/* ── Uptime strip ── */
function UptimeStrip() {
  return (
    <div className="flex h-4 gap-[2px]">
      {Array.from({ length: 30 }, (_, i) => (
        <span
          key={i}
          className="flex-1 rounded-[1.5px]"
          style={{
            background: i === 12 || i === 24 ? 'rgba(245, 158, 11, 0.8)' : 'rgba(255, 255, 255, 0.15)',
          }}
        />
      ))}
    </div>
  )
}

/* ── Trace list ── */
function TraceList() {
  const traces = [
    { id: 'tr_4a8f92', desc: 'INV-2026-003 PDF Generated', time: '142ms' },
    { id: 'tr_9c1b3e', desc: 'GSTR-1 JSON B2B Exported', time: '98ms' },
    { id: 'tr_2d7e4a', desc: 'Gmail Dispatch: Acme Corp', time: '310ms' },
  ]

  return (
    <div className="flex flex-col gap-2 text-[0.78rem]">
      {traces.map((t) => (
        <div key={t.id} className="flex items-center justify-between rounded-md bg-white/[0.02] px-2.5 py-1.5">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <code className="text-[0.75rem] text-sky-400">{t.id}</code>
            <span className="text-slate-50">{t.desc}</span>
          </span>
          <span className="text-slate-500" style={{ fontVariantNumeric: 'tabular-nums' }}>{t.time}</span>
        </div>
      ))}
    </div>
  )
}

const WIDGET_ITEMS: WidgetItem[] = [
  { id: 'runs', size: 'wide', label: 'Invoices Issued Today' },
  { id: 'health', size: 'sm', label: 'System Status' },
  { id: 'cost', size: 'sm', label: 'MTD B2B Billing' },
  { id: 'failures', size: 'sm', label: 'Validation Errors' },
  { id: 'traces', size: 'wide', label: 'Real-Time Engine Traces' },
  { id: 'evals', size: 'sm', label: 'Sec 44ADA Ratio' },
  { id: 'tools', size: 'wide', label: 'Engine Tools Executed' },
  { id: 'models', size: 'wide', label: 'Place of Supply Distribution' },
]

function renderWidget(item: WidgetItem) {
  switch (item.id) {
    case 'runs':
      return (
        <div>
          <div className="mb-3.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[0.74rem] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">⚡ Invoices Issued Today</span>
            <span className="text-[0.78rem] text-emerald-500">↑ 12% vs yesterday</span>
          </div>
          <div className="mb-1 text-[1.85rem] font-bold leading-[1.1] tracking-[-0.02em] text-white" style={{ fontVariantNumeric: 'tabular-nums' }}>
            24<span className="ml-1.5 text-[0.8rem] font-medium text-slate-600">invoices logged</span>
          </div>
          <div className="pt-4">
            <div className="mb-1.5 flex justify-between text-[0.72rem] text-slate-600">
              <span>45-Min Distribution (Last 5 Days)</span>
              <span className="text-sky-400">● Live telemetry</span>
            </div>
            <Heatmap />
          </div>
        </div>
      )
    case 'health':
      return (
        <div>
          <div className="mb-3.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[0.74rem] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">🛡️ System Status</span>
            <span className="text-[0.78rem] text-[var(--text-muted)]">30d</span>
          </div>
          <div className="mb-1 text-[1.85rem] font-bold leading-[1.1] text-emerald-500" style={{ fontVariantNumeric: 'tabular-nums' }}>
            99.98%<span className="ml-1.5 text-[0.8rem] font-medium text-slate-600">uptime</span>
          </div>
          <div className="flex items-center gap-1.5 text-[0.82rem] text-emerald-400">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
            <span>All systems nominal</span>
          </div>
          <div className="mt-auto pt-4">
            <UptimeStrip />
          </div>
        </div>
      )
    case 'cost':
      return (
        <div>
          <div className="mb-3.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[0.74rem] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">💰 MTD B2B Billing</span>
            <span className="text-[0.78rem] text-sky-400">+8% MoM</span>
          </div>
          <div className="mb-1 text-[1.85rem] font-bold leading-[1.1] text-white" style={{ fontVariantNumeric: 'tabular-nums' }}>
            ₹184.2k<span className="ml-1.5 text-[0.8rem] font-medium text-slate-600">gross</span>
          </div>
          <div className="mt-auto pt-4">
            <Sparkline />
          </div>
        </div>
      )
    case 'failures':
      return (
        <div>
          <div className="mb-3.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[0.74rem] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">🔒 Validation Errors</span>
            <span className="text-[0.78rem] text-[var(--text-muted)]">24h</span>
          </div>
          <div className="mb-1 text-[1.85rem] font-bold leading-[1.1] text-emerald-500" style={{ fontVariantNumeric: 'tabular-nums' }}>
            0.0% <span className="ml-1 text-[0.8rem] font-medium text-slate-500">rate</span>
          </div>
          <div className="mt-auto flex flex-col gap-1.5 pt-4 text-[0.78rem] text-[var(--text-muted)]">
            <div className="flex justify-between"><span>Luhn Checksum</span><strong className="text-emerald-500">0 Errors</strong></div>
            <div className="flex justify-between"><span>Rate-Limits</span><strong className="text-emerald-500">0 Quota</strong></div>
            <div className="flex justify-between"><span>Drive PDF Failures</span><strong className="text-emerald-500">0 Drops</strong></div>
          </div>
        </div>
      )
    case 'traces':
      return (
        <div>
          <div className="mb-3.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[0.74rem] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">🔍 Real-Time Engine Traces</span>
            <span className="flex items-center gap-1 text-[0.78rem] text-sky-400">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" style={{ animation: 'pulse 2s infinite' }} /> Live
            </span>
          </div>
          <div className="mb-1 text-[1.85rem] font-bold leading-[1.1] text-white" style={{ fontVariantNumeric: 'tabular-nums' }}>
            142ms <span className="ml-1 text-[0.8rem] font-medium text-slate-500">p50 execution</span>
          </div>
          <div className="mt-auto pt-4">
            <TraceList />
          </div>
        </div>
      )
    case 'evals':
      return (
        <div>
          <div className="mb-3.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[0.74rem] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">📊 Sec 44ADA Ratio</span>
            <span className="text-[0.78rem] text-[var(--text-muted)]">FY26</span>
          </div>
          <div className="mb-1 text-[1.85rem] font-bold leading-[1.1] text-violet-400" style={{ fontVariantNumeric: 'tabular-nums' }}>
            50.0% <span className="ml-1 text-[0.8rem] font-medium text-slate-500">statutory</span>
          </div>
          <div className="mt-auto flex flex-col gap-1.5 pt-4 text-[0.78rem] text-[var(--text-muted)]">
            <div className="flex justify-between"><span>Presumptive Profit</span><strong className="text-violet-400">₹92,100</strong></div>
            <div className="flex justify-between"><span>Audit Exemption</span><strong className="text-emerald-500">Applied</strong></div>
            <div className="flex justify-between"><span>Max Turnover Cap</span><strong className="text-slate-50">₹75 Lakhs</strong></div>
          </div>
        </div>
      )
    case 'tools':
      return (
        <div>
          <div className="mb-3.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[0.74rem] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">⚙️ Engine Tools Executed</span>
            <span className="text-[0.78rem] text-[var(--text-muted)]">Past 30d</span>
          </div>
          <div className="mb-1 text-[1.85rem] font-bold leading-[1.1] text-white" style={{ fontVariantNumeric: 'tabular-nums' }}>
            1,020 <span className="ml-1 text-[0.8rem] font-medium text-slate-500">invocations</span>
          </div>
          <div className="mt-auto grid grid-cols-2 gap-2.5 pt-4 text-[0.78rem]">
            {[
              ['Google Drive PDF Exporter', '412 runs', 'text-sky-400'],
              ['Gmail API Client Dispatch', '268 sent', 'text-sky-400'],
              ['GSTR-1 JSON Generator', '197 ready', 'text-violet-400'],
              ['GSTIN Luhn Validator', '143 checks', 'text-emerald-500'],
            ].map(([name, count, color]) => (
              <div key={name} className="flex justify-between rounded-lg border border-white/6 bg-white/[0.03] px-3 py-2">
                <span className="text-slate-300">{name}</span>
                <strong className={color as string}>{count}</strong>
              </div>
            ))}
          </div>
        </div>
      )
    case 'models':
      return (
        <div>
          <div className="mb-3.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[0.74rem] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">🌐 Place of Supply Distribution</span>
            <span className="text-[0.78rem] text-[var(--text-muted)]">FY 2025-26</span>
          </div>
          <div className="mb-1 text-[1.85rem] font-bold leading-[1.1] text-white" style={{ fontVariantNumeric: 'tabular-nums' }}>
            100% <span className="ml-1 text-[0.8rem] font-medium text-slate-500">tax reconciliation</span>
          </div>
          <div className="mt-auto pt-4">
            <div className="mb-3 flex h-1.5 gap-[3px] overflow-hidden rounded-full">
              <span className="bg-sky-400" style={{ width: '52%' }} title="Intra-State: 52%" />
              <span className="bg-indigo-400" style={{ width: '27%' }} title="Inter-State: 27%" />
              <span className="bg-violet-400" style={{ width: '13%' }} title="Zero-Rated Export: 13%" />
              <span className="bg-slate-400" style={{ width: '8%' }} title="SEZ Supplies: 8%" />
            </div>
            <div className="grid grid-cols-4 gap-2 text-[0.75rem] max-md:grid-cols-2">
              {[
                ['bg-sky-400', 'Intra-State (52%)'],
                ['bg-indigo-400', 'Inter-State (27%)'],
                ['bg-violet-400', 'Export / LUT (13%)'],
                ['bg-slate-400', 'SEZ (8%)'],
              ].map(([color, label]) => (
                <div key={label}>
                  <span className={`mr-1 inline-block h-2 w-2 rounded-full ${color}`} />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    default:
      return null
  }
}

export default function WidgetGrid() {
  const [items, setItems] = useState(WIDGET_ITEMS)

  return (
    <section className="py-[120px] max-md:py-20" id="workspace">
      <div className="relative z-[2] mx-auto max-w-[1200px] px-6">
        <ScrollReveal>
          <div className="mb-20 text-center">
            <span className="mb-6 inline-block rounded-full border border-indigo-500/20 bg-indigo-500/6 px-[18px] py-2 text-[0.75rem] font-bold uppercase tracking-[0.15em] text-[var(--primary)]">
              Customizable Workspace
            </span>
            <h2 className="mb-4 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--text-primary)] max-md:text-[clamp(1.8rem,5vw,2.5rem)]">
              Adjustable Compliance Cockpit
            </h2>
            <p className="mx-auto max-w-[600px] text-[1.1rem] font-normal text-[var(--text-muted)]">
              Drag and rearrange widgets to tailor your financial telemetry, audit logs, and compliance view to your exact workflow.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/8 px-4 py-2 text-[0.82rem] font-medium text-sky-400">
              <span>✨</span>
              <span>Click &amp; drag any card to reorder your workspace in real-time</span>
            </div>
            <button
              type="button"
              onClick={() => setItems([...WIDGET_ITEMS])}
              className="cursor-pointer rounded-full border border-white/12 bg-white/5 px-[18px] py-2 text-[0.82rem] font-semibold text-slate-300 transition-all hover:border-white/20 hover:bg-white/10 hover:text-white"
            >
              ↺ Reset Layout
            </button>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <DraggableWidgetGrid
            items={items}
            onChange={setItems}
            editable
            maxColumns={4}
            cellSize={270}
            gap={14}
            radius={20}
            renderItem={renderWidget}
          />
        </ScrollReveal>
      </div>
    </section>
  )
}
