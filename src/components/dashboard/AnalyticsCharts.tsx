'use client'

import React, { useState } from 'react'
import type { InvoiceRecord } from '@/lib/db'
import { TrendingUp, PieChart as PieIcon, BarChart3, IndianRupee, ShieldCheck } from 'lucide-react'

interface AnalyticsChartsProps {
  invoices: InvoiceRecord[]
}

export default function AnalyticsCharts({ invoices }: AnalyticsChartsProps) {
  const [activeTab, setActiveTab] = useState<'tax' | 'clients'>('tax')

  // Calculate Aggregates
  const totalTaxable = invoices.reduce((sum, inv) => sum + (inv.amount || 0), 0)
  const totalCGST = invoices.reduce((sum, inv) => sum + (inv.cgst || 0), 0)
  const totalSGST = invoices.reduce((sum, inv) => sum + (inv.sgst || 0), 0)
  const totalIGST = invoices.reduce((sum, inv) => sum + (inv.igst || 0), 0)
  const totalGST = totalCGST + totalSGST + totalIGST
  const grandTotal = totalTaxable + totalGST

  // Tax distribution percentages for donut chart
  const cgstPct = totalGST > 0 ? (totalCGST / totalGST) * 100 : 33.3
  const sgstPct = totalGST > 0 ? (totalSGST / totalGST) * 100 : 33.3
  const igstPct = totalGST > 0 ? (totalIGST / totalGST) * 100 : 33.4

  // Group invoices by month for bar chart
  const monthlyData: Record<string, { total: number; count: number }> = {}
  invoices.forEach((inv) => {
    const d = new Date(inv.date || inv.created_at)
    if (Number.isNaN(d.getTime())) return
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    if (!monthlyData[key]) {
      monthlyData[key] = { total: 0, count: 0 }
    }
    monthlyData[key].total += inv.total || 0
    monthlyData[key].count += 1
  })

  const sortedMonths = Object.keys(monthlyData).sort().slice(-6)
  const chartBars = sortedMonths.length
    ? sortedMonths.map((key) => {
        const [year, monthNumber] = key.split('-').map(Number)
        const month = new Date(year, monthNumber - 1, 1).toLocaleString('en-US', { month: 'short' })
        return { month, value: monthlyData[key].total }
      })
    : [{ month: 'No data', value: 0 }]
  const maxBarValue = Math.max(...chartBars.map((b) => b.value), 1)

  // Circumference for SVG Donut (r = 40 => C = 2 * PI * 40 = 251.32)
  const C = 251.32
  const cgstStroke = (cgstPct / 100) * C
  const sgstStroke = (sgstPct / 100) * C
  const igstStroke = (igstPct / 100) * C

  return (
    <div className="space-y-6">
      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Total Invoiced */}
        <div className="glass group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:border-indigo-500/30 hover:shadow-lg hover:shadow-indigo-500/10">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
            <span>Total Invoiced</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
              <IndianRupee className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 text-2xl font-bold tracking-tight text-white">
            ₹{grandTotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </div>
          <div className="mt-1.5 flex items-center gap-1.5 text-xs text-emerald-400">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>{invoices.length} Invoices generated</span>
          </div>
        </div>

        {/* GST Tax Collected */}
        <div className="glass group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/10">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
            <span>Total GST Split</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 text-2xl font-bold tracking-tight text-white">
            ₹{totalGST.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </div>
          <div className="mt-1.5 text-xs text-[var(--text-muted)]">
            Auto-calculated for GSTR-1
          </div>
        </div>

        {/* Base Taxable Turnover */}
        <div className="glass group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/10">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
            <span>Taxable Turnover</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
              <BarChart3 className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 text-2xl font-bold tracking-tight text-white">
            ₹{totalTaxable.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </div>
          <div className="mt-1.5 text-xs text-[var(--text-muted)]">
            Net Taxable Revenue
          </div>
        </div>

        {/* Active Slabs */}
        <div className="glass group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:border-violet-500/30 hover:shadow-lg hover:shadow-violet-500/10">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
            <span>Effective Rate</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
              <PieIcon className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 text-2xl font-bold tracking-tight text-white">
            {totalTaxable > 0 ? ((totalGST / totalTaxable) * 100).toFixed(1) : '18.0'}%
          </div>
          <div className="mt-1.5 text-xs text-indigo-400">
            Standard Services Rate
          </div>
        </div>
      </div>

      {/* Main Visual Graphs Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Donut Pie Chart: GST Tax Split */}
        <div className="glass rounded-2xl p-6 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <h3 className="text-base font-bold text-white">GST Tax Distribution</h3>
              <p className="text-xs text-[var(--text-muted)]">CGST vs SGST vs IGST composition</p>
            </div>
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400 border border-emerald-500/20">
              Live Split
            </span>
          </div>

          <div className="mt-6 flex flex-col items-center sm:flex-row sm:justify-around gap-6">
            {/* SVG Donut Chart */}
            <div className="relative h-44 w-44 shrink-0">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                {/* Background Ring */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke="rgba(255, 255, 255, 0.05)"
                  strokeWidth="14"
                />

                {/* CGST Segment (Cyan) */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke="#06b6d4"
                  strokeWidth="14"
                  strokeDasharray={`${cgstStroke} ${C - cgstStroke}`}
                  strokeDashoffset="0"
                  className="transition-all duration-700 ease-out"
                />

                {/* SGST Segment (Indigo) */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke="#6366f1"
                  strokeWidth="14"
                  strokeDasharray={`${sgstStroke} ${C - sgstStroke}`}
                  strokeDashoffset={-cgstStroke}
                  className="transition-all duration-700 ease-out"
                />

                {/* IGST Segment (Violet/Amber) */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke="#a855f7"
                  strokeWidth="14"
                  strokeDasharray={`${igstStroke} ${C - igstStroke}`}
                  strokeDashoffset={-(cgstStroke + sgstStroke)}
                  className="transition-all duration-700 ease-out"
                />
              </svg>

              {/* Donut Center Display */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-[0.65rem] font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
                  Total Tax
                </span>
                <span className="text-sm font-bold text-white">
                  ₹{totalGST > 0 ? (totalGST / 1000).toFixed(1) + 'k' : '0k'}
                </span>
              </div>
            </div>

            {/* Legend & Breakdown */}
            <div className="w-full space-y-3 text-xs">
              <div className="flex items-center justify-between rounded-xl bg-white/[0.03] p-2.5 border border-white/5">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.6)]" />
                  <span className="font-medium text-white">CGST (Intra)</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-white">₹{totalCGST.toLocaleString('en-IN')}</div>
                  <div className="text-[0.65rem] text-[var(--text-muted)]">{cgstPct.toFixed(0)}%</div>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-white/[0.03] p-2.5 border border-white/5">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]" />
                  <span className="font-medium text-white">SGST (Intra)</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-white">₹{totalSGST.toLocaleString('en-IN')}</div>
                  <div className="text-[0.65rem] text-[var(--text-muted)]">{sgstPct.toFixed(0)}%</div>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-white/[0.03] p-2.5 border border-white/5">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.6)]" />
                  <span className="font-medium text-white">IGST (Inter/Export)</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-white">₹{totalIGST.toLocaleString('en-IN')}</div>
                  <div className="text-[0.65rem] text-[var(--text-muted)]">{igstPct.toFixed(0)}%</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bar Chart: Monthly Invoicing Volume */}
        <div className="glass rounded-2xl p-6 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <h3 className="text-base font-bold text-white">Invoicing Trend</h3>
              <p className="text-xs text-[var(--text-muted)]">Monthly revenue and tax turnover</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <span className="inline-block h-2 w-2 rounded-full bg-indigo-500" />
              <span>Gross Total (₹)</span>
            </div>
          </div>

          <div className="mt-8 flex h-48 items-end justify-between gap-4 px-2">
            {chartBars.map((b) => {
              const heightPercent = Math.max(15, Math.round((b.value / maxBarValue) * 100))
              return (
                <div key={b.month} className="group relative flex flex-1 flex-col items-center h-full justify-end">
                  {/* Tooltip on Hover */}
                  <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 border border-white/10 text-white text-[0.7rem] py-1 px-2.5 rounded-lg pointer-events-none whitespace-nowrap shadow-xl z-10">
                    ₹{b.value.toLocaleString('en-IN')}
                  </div>

                  {/* Bar Body */}
                  <div
                    style={{ height: `${heightPercent}%` }}
                    className="w-full max-w-[50px] rounded-t-xl bg-gradient-to-t from-indigo-600/40 via-indigo-500 to-indigo-400 group-hover:brightness-125 transition-all duration-300 relative overflow-hidden"
                  >
                    <div className="absolute inset-x-0 top-0 h-1 bg-white/40" />
                  </div>

                  {/* Label */}
                  <span className="mt-3 text-xs font-semibold text-[var(--text-muted)] group-hover:text-white transition-colors">
                    {b.month}
                  </span>
                </div>
              )
            })}
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl bg-white/[0.02] p-3 text-xs text-[var(--text-muted)] border border-white/5">
            <span>Average Value / Invoice: <strong className="text-white">₹{invoices.length > 0 ? (grandTotal / invoices.length).toLocaleString('en-IN', { maximumFractionDigits: 0 }) : 0}</strong></span>
            <span className="text-emerald-400 font-medium">Auto-synced with Sheet</span>
          </div>
        </div>
      </div>
    </div>
  )
}
