'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Sparkles, ArrowRight, CheckCircle2, RotateCcw, Pencil, Trash2, Zap } from 'lucide-react'

const GST_RATES = [0, 5, 12, 18, 28]

// 1-Click Presets to eliminate repetitive typing
const PRESETS = [
  {
    label: '⚡ Tech Retainer',
    amount: '50000',
    description: 'Full stack development & maintenance retainer (SAC 998314)',
    gst_rate: '18',
    place_of_supply: 'intra',
  },
  {
    label: '🎨 Design Sprint',
    amount: '35000',
    description: 'UI/UX Design system, typography & mobile prototype delivery',
    gst_rate: '18',
    place_of_supply: 'intra',
  },
  {
    label: '🌐 Global / Export',
    amount: '80000',
    description: 'Cross-border cloud engineering services (Export/Interstate)',
    gst_rate: '18',
    place_of_supply: 'inter',
  },
]

export default function InvoiceForm() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<{ success?: boolean; error?: string; invoiceNum?: string } | null>(null)
  const [savedClients, setSavedClients] = useState<
    { name: string; gstin: string; place: string }[]
  >([])
  const [editingClient, setEditingClient] = useState<{
    originalName: string
    name: string
    gstin: string
    place: string
  } | null>(null)

  const [form, setForm] = useState({
    invoice_number: `INV-2026-00${Math.floor(Math.random() * 900) + 100}`,
    date: new Date().toISOString().split('T')[0],
    client_name: '',
    client_gstin: '',
    description: '',
    amount: '',
    gst_rate: '18',
    place_of_supply: 'intra',
  })

  useEffect(() => {
    let active = true
    fetch('/api/invoice')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !Array.isArray(data?.invoices)) return
        const clients = new Map<string, { name: string; gstin: string; place: string }>()
        data.invoices.forEach((invoice: {
          client_name?: string
          client_gstin?: string
          place_of_supply?: string
        }) => {
          const name = invoice.client_name?.trim()
          if (!name) return
          const key = name.toLowerCase()
          if (!clients.has(key)) {
            clients.set(key, {
              name,
              gstin: invoice.client_gstin || '',
              place: invoice.place_of_supply || 'intra',
            })
          }
        })
        setSavedClients(Array.from(clients.values()))
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  // Auto-fill template
  const applyPreset = (preset: typeof PRESETS[0]) => {
    setForm((prev) => ({
      ...prev,
      amount: preset.amount,
      description: preset.description,
      gst_rate: preset.gst_rate,
      place_of_supply: preset.place_of_supply,
    }))
  }

  // Auto-fill client
  const applyClient = (client: { name: string; gstin: string; place: string }) => {
    setForm((prev) => ({
      ...prev,
      client_name: client.name,
      client_gstin: client.gstin,
      place_of_supply: client.place,
    }))
  }

  const refreshSavedClients = async () => {
    const res = await fetch('/api/invoice', { cache: 'no-store' })
    if (!res.ok) return
    const data = await res.json()
    if (!Array.isArray(data.invoices)) return
    const clients = new Map<string, { name: string; gstin: string; place: string }>()
    data.invoices.forEach((invoice: {
      client_name?: string
      client_gstin?: string
      place_of_supply?: string
    }) => {
      const name = invoice.client_name?.trim()
      if (!name) return
      const key = name.toLowerCase()
      if (!clients.has(key)) {
        clients.set(key, {
          name,
          gstin: invoice.client_gstin || '',
          place: invoice.place_of_supply || 'intra',
        })
      }
    })
    setSavedClients(Array.from(clients.values()))
  }

  const saveClientEdit = async () => {
    if (!editingClient) return
    const res = await fetch('/api/invoice', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'update-client',
        oldName: editingClient.originalName,
        name: editingClient.name,
        gstin: editingClient.gstin,
        place: editingClient.place,
      }),
    })
    if (!res.ok) {
      const data = await res.json().catch(() => ({}))
      alert(data.error || 'Failed to update client')
      return
    }
    setEditingClient(null)
    await refreshSavedClients()
    window.dispatchEvent(new CustomEvent('invoice-created'))
  }

  const removeClient = async (client: { name: string }) => {
    if (!window.confirm(`Remove ${client.name} and every invoice for this client? This will also remove those rows from Google Sheets.`)) return
    const res = await fetch('/api/invoice', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'delete-client', clientName: client.name }),
    })
    if (!res.ok) {
      const data = await res.json().catch(() => ({}))
      alert(data.error || 'Failed to remove client')
      return
    }
    setEditingClient(null)
    await refreshSavedClients()
    window.dispatchEvent(new CustomEvent('invoice-created'))
  }

  const amountNum = parseFloat(form.amount) || 0
  const rateNum = parseFloat(form.gst_rate) || 0

  // Calculate live taxes
  const isInter = form.place_of_supply === 'inter'
  const cgst = isInter ? 0 : (amountNum * rateNum) / 200
  const sgst = isInter ? 0 : (amountNum * rateNum) / 200
  const igst = isInter ? (amountNum * rateNum) / 100 : 0
  const total = amountNum + (isInter ? igst : cgst + sgst)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (amountNum <= 0) {
      setResult({ error: 'Please enter a base amount greater than zero' })
      return
    }

    if (!form.client_name.trim()) {
      setResult({ error: 'Please enter a client or company name' })
      return
    }

    setLoading(true)
    setResult(null)

    const submittedNum = form.invoice_number

    try {
      const res = await fetch('/api/invoice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          amount: amountNum,
          gst_rate: rateNum,
          cgst,
          sgst,
          igst,
          total,
        }),
      })

      const data = await res.json()
      if (res.ok) {
        try {
          const storageKey = 'dts-custom-invoices'
          const existing = JSON.parse(localStorage.getItem(storageKey) || '[]') as Array<Record<string, unknown>>
          const invoice = data.invoice
          if (invoice) {
            const key = String(invoice.invoice_number || invoice.id || '')
            const merged = [invoice, ...existing].filter((item, index, items) =>
              items.findIndex((candidate) =>
                String(candidate.invoice_number || candidate.id || '') ===
                String(item.invoice_number || item.id || '')
              ) === index
            )
            localStorage.setItem(storageKey, JSON.stringify(merged))
          }
        } catch {}
        window.dispatchEvent(new CustomEvent('invoice-created', { detail: data.invoice }))
        setResult({ success: true, invoiceNum: submittedNum })
        setForm({
          invoice_number: `INV-2026-00${Math.floor(Math.random() * 900) + 100}`,
          date: new Date().toISOString().split('T')[0],
          client_name: '',
          client_gstin: '',
          description: '',
          amount: '',
          gst_rate: '18',
          place_of_supply: 'intra',
        })
      } else {
        setResult({ error: data.error || 'Failed to create invoice' })
      }
    } catch {
      setResult({ error: 'Network error. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none transition-all focus:border-indigo-500 focus:bg-white/[0.08] focus:ring-1 focus:ring-indigo-500'
  const labelClass = 'mb-1 text-xs font-semibold uppercase tracking-wider text-[var(--text-subtle)]'

  return (
    <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/10">
      {/* Top Gloss highlight */}
      <div className="pointer-events-none absolute left-[15%] right-[15%] top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent" />

      {result?.success ? (
        <div className="py-10 text-center animate-in fade-in zoom-in-95 duration-300">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-bold text-white">Invoice Created &amp; Synced!</h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {result.invoiceNum} was saved to your records and synced to your Google Sheet workspace.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => setResult(null)}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Create Another</span>
            </button>
            <Link
              href="/dashboard"
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] px-6 py-2.5 text-xs font-semibold text-white shadow-lg hover:brightness-110 transition-all no-underline"
            >
              <span>View Updated Analytics</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Quick 1-Click Templates */}
          <div>
            <div className="flex items-center gap-2 mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
              <span>Quick 1-Click Templates</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {PRESETS.map((p) => (
                <button
                  type="button"
                  key={p.label}
                  onClick={() => applyPreset(p)}
                  className="cursor-pointer rounded-xl border border-white/5 bg-white/[0.03] p-3 text-left transition-all hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:shadow-md"
                >
                  <div className="text-xs font-bold text-white">{p.label}</div>
                  <div className="mt-0.5 text-[0.7rem] text-[var(--text-muted)] truncate">₹{Number(p.amount).toLocaleString('en-IN')} • 18% GST</div>
                </button>
              ))}
              {savedClients.length === 0 && (
                <span className="text-xs text-[var(--text-muted)]">
                  Clients you enter will appear here after you save your first invoice.
                </span>
              )}
            </div>
          </div>

          {/* Quick Client Autofill */}
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
              Your Saved Clients (1-Click Fill)
            </div>
            <div className="flex flex-wrap gap-2">
              {savedClients.map((c) => (
                <div
                  key={c.name}
                  className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04]"
                >
                  <button
                    type="button"
                    onClick={() => applyClient(c)}
                    className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1 text-xs text-[var(--text-muted)] hover:text-white transition-all"
                  >
                    <span>{c.name}</span>
                    <span className="text-[0.65rem] text-[var(--text-subtle)]">({c.place})</span>
                  </button>
                  <button
                    type="button"
                    title={`Edit ${c.name}`}
                    onClick={() => setEditingClient({
                      originalName: c.name,
                      name: c.name,
                      gstin: c.gstin,
                      place: c.place,
                    })}
                    className="cursor-pointer p-1.5 text-[var(--text-subtle)] hover:text-indigo-300"
                  >
                    <Pencil className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    title={`Remove ${c.name}`}
                    onClick={() => removeClient(c)}
                    className="cursor-pointer p-1.5 pr-2 text-[var(--text-subtle)] hover:text-red-300"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
              {savedClients.length === 0 && (
                <span className="text-xs text-[var(--text-muted)]">
                  No saved clients yet.
                </span>
              )}
            </div>
            {editingClient && (
              <div className="mt-3 grid gap-2 rounded-xl border border-indigo-500/20 bg-indigo-500/[0.06] p-3 sm:grid-cols-[1fr_1fr_160px_auto]">
                <input
                  className={inputClass}
                  value={editingClient.name}
                  onChange={(event) => setEditingClient({ ...editingClient, name: event.target.value })}
                  placeholder="Client name"
                />
                <input
                  className={inputClass}
                  value={editingClient.gstin}
                  onChange={(event) => setEditingClient({ ...editingClient, gstin: event.target.value })}
                  placeholder="GSTIN"
                />
                <select
                  className={inputClass}
                  value={editingClient.place}
                  onChange={(event) => setEditingClient({ ...editingClient, place: event.target.value })}
                >
                  <option value="intra">Intra-state</option>
                  <option value="inter">Inter-state</option>
                </select>
                <div className="flex gap-2">
                  <button type="button" onClick={saveClientEdit} className="cursor-pointer rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white">
                    Save
                  </button>
                  <button type="button" onClick={() => setEditingClient(null)} className="cursor-pointer rounded-lg border border-white/10 px-3 py-2 text-xs text-white">
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Main Inputs: 2 Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Invoice Number</label>
              <input
                className={inputClass}
                value={form.invoice_number}
                onChange={(e) => setForm({ ...form, invoice_number: e.target.value })}
                required
              />
            </div>
            <div>
              <label className={labelClass}>Invoice Date</label>
              <input
                type="date"
                className={inputClass}
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Client / Company Name</label>
              <input
                className={inputClass}
                placeholder="Enter client or company name"
                value={form.client_name}
                onChange={(e) => setForm({ ...form, client_name: e.target.value })}
                required
              />
            </div>
            <div>
              <label className={labelClass}>
                <span>Client GSTIN (15 Chars)</span>
                <span className="text-[0.65rem] lowercase text-[var(--text-subtle)] ml-1">(optional B2C)</span>
              </label>
              <input
                className={`${inputClass} font-mono uppercase`}
                placeholder="27ABCDE1234F1Z5"
                maxLength={15}
                value={form.client_gstin}
                onChange={(e) => setForm({ ...form, client_gstin: e.target.value.toUpperCase() })}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Service Description</label>
            <input
              className={inputClass}
              placeholder="e.g. Full stack web development & GST system delivery"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
          </div>

          {/* Amount and Rates */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>Base Amount (₹)</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-indigo-400">₹</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  className={`${inputClass} pl-8`}
                  placeholder="50000"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>GST Rate</label>
              <select
                className={inputClass}
                value={form.gst_rate}
                onChange={(e) => setForm({ ...form, gst_rate: e.target.value })}
              >
                {GST_RATES.map((r) => (
                  <option key={r} value={r} className="bg-slate-900 text-white">
                    {r}% {r === 18 ? '(Standard)' : ''}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Place of Supply</label>
              <select
                className={inputClass}
                value={form.place_of_supply}
                onChange={(e) => setForm({ ...form, place_of_supply: e.target.value })}
              >
                <option value="intra" className="bg-slate-900 text-white">Same State (CGST + SGST)</option>
                <option value="inter" className="bg-slate-900 text-white">Other State / Export (IGST)</option>
              </select>
            </div>
          </div>

          {/* Live Tax Split Preview Card */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-xs">
            <div className="flex items-center justify-between text-[var(--text-subtle)] uppercase tracking-wider font-semibold mb-2">
              <span>Automatic Tax Split</span>
              <span className="text-emerald-400">Live Calculated</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-2 border-y border-white/5">
              <div>
                <span className="text-[var(--text-muted)]">Taxable Base</span>
                <div className="text-sm font-bold text-white">₹{amountNum.toLocaleString('en-IN')}</div>
              </div>
              {isInter ? (
                <div>
                  <span className="text-purple-400">IGST ({rateNum}%)</span>
                  <div className="text-sm font-bold text-white">₹{igst.toLocaleString('en-IN')}</div>
                </div>
              ) : (
                <>
                  <div>
                    <span className="text-cyan-400">CGST ({rateNum / 2}%)</span>
                    <div className="text-sm font-bold text-white">₹{cgst.toLocaleString('en-IN')}</div>
                  </div>
                  <div>
                    <span className="text-indigo-400">SGST ({rateNum / 2}%)</span>
                    <div className="text-sm font-bold text-white">₹{sgst.toLocaleString('en-IN')}</div>
                  </div>
                </>
              )}
              <div>
                <span className="text-[var(--text-muted)]">Grand Total</span>
                <div className="text-sm font-bold text-[var(--secondary)]">₹{total.toLocaleString('en-IN')}</div>
              </div>
            </div>
          </div>

          {result?.error && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-300">
              ⚠️ {result.error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 transition-all hover:brightness-110 disabled:opacity-50"
          >
            {loading ? (
              <span>Saving &amp; Syncing to Sheet...</span>
            ) : (
              <>
                <Zap className="h-4 w-4" />
                <span>Create &amp; Log Invoice →</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  )
}
