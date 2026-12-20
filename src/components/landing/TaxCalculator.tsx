'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import ScrollReveal from './ScrollReveal'

function numToWords(n: number): string {
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen']
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety']

  function group(num: number): string {
    if (num === 0) return ''
    if (num < 20) return ones[num]
    if (num < 100) return tens[Math.floor(num / 10)] + (num % 10 !== 0 ? ' ' + ones[num % 10] : '')
    return ones[Math.floor(num / 100)] + ' Hundred' + (num % 100 !== 0 ? ' ' + group(num % 100) : '')
  }

  const int = Math.floor(Math.abs(n))
  if (int === 0) return 'Zero Rupees Only'
  let str = ''
  const cr = Math.floor(int / 10000000)
  const lk = Math.floor((int % 10000000) / 100000)
  const th = Math.floor((int % 100000) / 1000)
  const hd = int % 1000
  if (cr > 0) str += group(cr) + ' Crore '
  if (lk > 0) str += group(lk) + ' Lakh '
  if (th > 0) str += group(th) + ' Thousand '
  if (hd > 0) str += group(hd)
  return str.trim() + ' Rupees Only'
}

function formatINR(n: number): string {
  return '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function AnimatedValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const prevValue = useRef(value)

  useEffect(() => {
    if (prevValue.current !== value && ref.current) {
      const el = ref.current
      el.style.transition = 'opacity 0.2s ease, transform 0.2s ease'
      el.style.opacity = '0.4'
      el.style.transform = 'translateY(4px)'
      const t = setTimeout(() => {
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      }, 150)
      prevValue.current = value
      return () => clearTimeout(t)
    }
  }, [value])

  return <span ref={ref}>{value}</span>
}

const GST_RATES = [0, 5, 12, 18, 28]

export default function TaxCalculator() {
  const [amount, setAmount] = useState(50000)
  const [gstRate, setGstRate] = useState(18)
  const [isInterState, setIsInterState] = useState(false)

  const base = amount || 0
  const halfRate = gstRate / 2
  const cgst = isInterState ? 0 : Math.round(base * (halfRate / 100) * 100) / 100
  const sgst = isInterState ? 0 : Math.round(base * (halfRate / 100) * 100) / 100
  const igst = isInterState ? Math.round(base * (gstRate / 100) * 100) / 100 : 0
  const total = base + cgst + sgst + igst
  const sec44ada = Math.round(base * 0.5 * 100) / 100

  return (
    <section className="relative py-[130px] max-md:py-20" id="calculator">
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[70%] w-[90%] max-w-[1100px] -translate-x-1/2 -translate-y-1/2"
        style={{
          background: `
            radial-gradient(ellipse 45% 40% at 20% 40%, rgba(139, 92, 246, 0.18) 0%, transparent 70%),
            radial-gradient(ellipse 50% 45% at 80% 60%, rgba(59, 130, 246, 0.2) 0%, transparent 70%),
            radial-gradient(circle 350px at 50% 50%, rgba(168, 85, 247, 0.12) 0%, transparent 70%)
          `,
          filter: 'blur(60px)',
        }}
      />

      <div className="relative z-[2] mx-auto max-w-[1200px] px-6">
        <ScrollReveal>
          <div className="mb-20 text-center">
            <span className="mb-6 inline-block rounded-full border border-indigo-500/20 bg-indigo-500/6 px-[18px] py-2 text-[0.75rem] font-bold uppercase tracking-[0.15em] text-[var(--primary)]">
              Interactive Demo
            </span>
            <h2 className="mb-4 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--text-primary)] max-md:text-[clamp(1.8rem,5vw,2.5rem)]">
              Test the Engine&apos;s Tax Math Live
            </h2>
            <p className="mx-auto max-w-[600px] text-[1.1rem] font-normal text-[var(--text-muted)]">
              Experience the exact place-of-supply logic and Section 44ADA presumptive earnings modeled by the Apps Script engine.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div
            className="relative z-[1] grid grid-cols-1 md:grid-cols-[1.15fr_1fr] gap-11 overflow-hidden rounded-[var(--radius-xl)] p-[50px] max-md:p-7"
            style={{
              background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.08) 0%, rgba(139, 92, 246, 0.04) 40%, rgba(59, 130, 246, 0.05) 100%)',
              backdropFilter: 'blur(36px) saturate(180%)',
              WebkitBackdropFilter: 'blur(36px) saturate(180%)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              boxShadow: '0 24px 64px -12px rgba(0, 0, 0, 0.6), 0 0 50px -15px rgba(139, 92, 246, 0.24), inset 0 1.5px 1px 0 rgba(255, 255, 255, 0.4), inset 0 -1px 1px 0 rgba(255, 255, 255, 0.08)',
            }}
          >
            {/* Glossy top edge */}
            <span
              className="pointer-events-none absolute top-0 left-[10%] right-[10%] h-px"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.75) 40%, rgba(168, 85, 247, 0.5) 70%, transparent)',
              }}
            />

            {/* Inputs */}
            <div className="flex flex-col gap-7 text-left">
              {/* Amount input */}
              <div>
                <label className="mb-2.5 flex items-center justify-between text-[0.74rem] font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Invoice Base Value / Professional Fee
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-[18px] text-[1.25rem] font-bold text-indigo-400">₹</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                    step={1000}
                    min={0}
                    className="w-full rounded-[var(--radius-md)] border border-white/14 bg-white/[0.04] py-[18px] pr-[18px] pl-[44px] text-[1.45rem] font-bold text-white outline-none transition-all focus:border-violet-500/60 focus:bg-white/7"
                    style={{
                      fontFamily: 'inherit',
                      boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                    }}
                  />
                </div>
              </div>

              {/* GST Rate selector */}
              <div>
                <label className="mb-2.5 block text-[0.74rem] font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  GST Slab Rate
                </label>
                <div className="flex flex-wrap gap-2">
                  {GST_RATES.map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setGstRate(rate)}
                      className={`min-w-[54px] flex-1 cursor-pointer rounded-[var(--radius-md)] border px-2 py-3 text-[0.88rem] font-semibold transition-all
                        ${
                          gstRate === rate
                            ? 'border-violet-500/50 text-white'
                            : 'border-white/10 bg-white/[0.03] text-[var(--text-muted)] hover:bg-white/8 hover:text-white hover:-translate-y-0.5'
                        }
                      `}
                      style={
                        gstRate === rate
                          ? {
                              background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.25) 0%, rgba(59, 130, 246, 0.2) 100%)',
                              boxShadow: '0 0 22px rgba(139, 92, 246, 0.3), inset 0 1px 1px rgba(255, 255, 255, 0.3)',
                            }
                          : undefined
                      }
                    >
                      {rate}%
                    </button>
                  ))}
                </div>
              </div>

              {/* Place of Supply */}
              <div>
                <label className="mb-2.5 block text-[0.74rem] font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Place of Supply
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setIsInterState(false)}
                    className={`cursor-pointer rounded-[var(--radius-md)] border p-4 text-left text-[0.85rem] font-semibold transition-all
                      ${
                        !isInterState
                          ? 'border-blue-400/45 text-white'
                          : 'border-white/10 bg-white/[0.03] text-[var(--text-muted)] hover:bg-white/6 hover:text-white hover:-translate-y-0.5'
                      }
                    `}
                    style={
                      !isInterState
                        ? {
                            background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.18) 0%, rgba(139, 92, 246, 0.12) 100%)',
                            boxShadow: '0 0 24px rgba(59, 130, 246, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.25)',
                          }
                        : undefined
                    }
                  >
                    Same-State Client
                    <span className={`mt-1 block text-[0.72rem] font-normal ${!isInterState ? 'text-slate-300' : 'text-slate-600'}`}>
                      Intra-state: CGST + SGST
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsInterState(true)}
                    className={`cursor-pointer rounded-[var(--radius-md)] border p-4 text-left text-[0.85rem] font-semibold transition-all
                      ${
                        isInterState
                          ? 'border-blue-400/45 text-white'
                          : 'border-white/10 bg-white/[0.03] text-[var(--text-muted)] hover:bg-white/6 hover:text-white hover:-translate-y-0.5'
                      }
                    `}
                    style={
                      isInterState
                        ? {
                            background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.18) 0%, rgba(139, 92, 246, 0.12) 100%)',
                            boxShadow: '0 0 24px rgba(59, 130, 246, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.25)',
                          }
                        : undefined
                    }
                  >
                    Other-State Client
                    <span className={`mt-1 block text-[0.72rem] font-normal ${isInterState ? 'text-slate-300' : 'text-slate-600'}`}>
                      Inter-state: IGST
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Results */}
            <div
              className="relative flex flex-col justify-between rounded-[var(--radius-lg)] border border-white/16 p-[34px] text-left"
              style={{
                background: 'linear-gradient(160deg, rgba(255, 255, 255, 0.05) 0%, rgba(139, 92, 246, 0.04) 50%, rgba(37, 99, 235, 0.05) 100%)',
                boxShadow: '0 16px 40px rgba(0, 0, 0, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.3)',
              }}
            >
              <div>
                {/* Base Amount */}
                <div className="flex items-center justify-between border-b border-white/5 py-3 text-[0.92rem]">
                  <span className="text-[var(--text-muted)]">Taxable Base Amount</span>
                  <span className="font-semibold text-white" style={{ fontVariantNumeric: 'tabular-nums' }}>
                    <AnimatedValue value={formatINR(base)} />
                  </span>
                </div>

                {/* CGST/SGST rows */}
                {!isInterState && (
                  <>
                    <div className="flex items-center justify-between border-b border-white/5 py-3 text-[0.92rem]">
                      <span className="text-[var(--text-muted)]">CGST ({halfRate}%)</span>
                      <span className="font-semibold text-white" style={{ fontVariantNumeric: 'tabular-nums' }}>
                        <AnimatedValue value={formatINR(cgst)} />
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-b border-white/5 py-3 text-[0.92rem]">
                      <span className="text-[var(--text-muted)]">SGST ({halfRate}%)</span>
                      <span className="font-semibold text-white" style={{ fontVariantNumeric: 'tabular-nums' }}>
                        <AnimatedValue value={formatINR(sgst)} />
                      </span>
                    </div>
                  </>
                )}

                {/* IGST row */}
                {isInterState && (
                  <div className="flex items-center justify-between border-b border-white/5 py-3 text-[0.92rem]">
                    <span className="text-[var(--text-muted)]">IGST ({gstRate}%)</span>
                    <span className="font-semibold text-white" style={{ fontVariantNumeric: 'tabular-nums' }}>
                      <AnimatedValue value={formatINR(igst)} />
                    </span>
                  </div>
                )}

                {/* Total */}
                <div className="mt-2 flex items-center justify-between border-t border-white/14 pt-5">
                  <span className="text-[1.1rem] font-bold text-slate-50">Total Invoice Value</span>
                  <span
                    className="text-[1.9rem] font-extrabold tracking-[-0.03em] text-sky-400"
                    style={{
                      textShadow: '0 0 24px rgba(56, 189, 248, 0.4)',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    <AnimatedValue value={formatINR(total)} />
                  </span>
                </div>

                <p className="mt-2 text-[0.75rem] italic text-[var(--text-subtle)]">
                  {numToWords(total)}
                </p>
              </div>

              {/* Section 44ADA card */}
              <div
                className="mt-[22px] rounded-[var(--radius-md)] border border-violet-500/30 p-5"
                style={{
                  background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.12) 0%, rgba(59, 130, 246, 0.06) 100%)',
                  boxShadow: 'inset 0 1px 1px rgba(255, 255, 255, 0.2)',
                }}
              >
                <div className="flex items-center justify-between text-[0.82rem] font-bold text-slate-100">
                  <span>Section 44ADA Presumptive Income</span>
                  <span className="text-[0.95rem] text-violet-400" style={{ fontVariantNumeric: 'tabular-nums' }}>
                    <AnimatedValue value={formatINR(sec44ada)} />
                  </span>
                </div>
                <p className="mt-1.5 text-[0.76rem] leading-[1.55] text-[var(--text-muted)]">
                  Under Section 44ADA, professionals can declare 50% of gross revenue as taxable profit without maintaining complex expense books.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
