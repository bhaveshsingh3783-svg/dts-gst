'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import type { InvoiceRecord, UserRecord } from '@/lib/db'
import AnalyticsCharts from './AnalyticsCharts'
import InvoiceDetailModal from './InvoiceDetailModal'
import { UserTable, type User } from '@/components/ui/user-table'
import {
  Plus,
  ExternalLink,
  FileSpreadsheet,
  ShieldCheck,
  Sparkles,
  ReceiptText,
  BookOpen,
  RefreshCw,
  Download,
  CheckCircle2,
  Edit3,
  HardDrive,
  Database,
  Check,
  X,
} from 'lucide-react'

interface DashboardOverviewProps {
  user: UserRecord | null
  userEmail: string
  userName: string
  initialInvoices: InvoiceRecord[]
}

export default function DashboardOverview({
  user,
  userEmail,
  userName,
  initialInvoices,
}: DashboardOverviewProps) {
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(initialInvoices)
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceRecord | null>(null)
  const [sheetId, setSheetId] = useState<string>(
    user?.sheet_id || '13qxZc5Vci14MZE9NWQfad1p6h9j81jh4ovd9msCzQpM'
  )
  const [isSyncing, setIsSyncing] = useState(false)
  const [syncStatus, setSyncStatus] = useState<{
    type: 'success' | 'error' | null
    message: string
  }>({ type: null, message: '' })

  const [isEditingSheet, setIsEditingSheet] = useState(false)
  const [sheetInput, setSheetInput] = useState(sheetId)
  const [isSavingSheet, setIsSavingSheet] = useState(false)

  useEffect(() => {
    let active = true

    const refreshInvoices = async () => {
      try {
        const res = await fetch('/api/invoice', { cache: 'no-store' })
        const data = res.ok ? await res.json() : null
        const apiInvoices: InvoiceRecord[] = Array.isArray(data?.invoices) ? data.invoices : []
        let cachedInvoices: InvoiceRecord[] = []
        try {
          cachedInvoices = JSON.parse(localStorage.getItem('dts-custom-invoices') || '[]')
        } catch {}
        const merged = new Map<string, InvoiceRecord>()
        cachedInvoices.forEach((invoice) => {
          merged.set(invoice.invoice_number || invoice.id, invoice)
        })
        apiInvoices.forEach((invoice) => {
          merged.set(invoice.invoice_number || invoice.id, invoice)
        })
        if (active) {
          setInvoices(Array.from(merged.values()).sort((a, b) =>
            `${b.date}${b.created_at}`.localeCompare(`${a.date}${a.created_at}`)
          ))
        }
      } catch {
        // Keep the server-provided invoices visible if a refresh fails.
      }
    }

    refreshInvoices()
    const handleInvoiceCreated = () => refreshInvoices()
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') refreshInvoices()
    }

    window.addEventListener('invoice-created', handleInvoiceCreated)
    window.addEventListener('focus', refreshInvoices)
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      active = false
      window.removeEventListener('invoice-created', handleInvoiceCreated)
      window.removeEventListener('focus', refreshInvoices)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  // Map invoices into User objects for the UserTable component with Bloavatar faces
  const latestInvoicesByClient = new Map<string, InvoiceRecord>()
  invoices.forEach((inv) => {
    const key = inv.client_name.trim().toLowerCase()
    const existing = latestInvoicesByClient.get(key)
    if (!existing || inv.date >= existing.date) latestInvoicesByClient.set(key, inv)
  })
  const tableUsers: User[] = Array.from(latestInvoicesByClient.values()).map((inv) => ({
    id: inv.client_email || `${inv.client_name.toLowerCase().replace(/[^a-z0-9]/g, '')}@client.io`,
    name: inv.client_name,
    email: inv.client_email || `Invoice #${inv.invoice_number}`,
    role: `₹${inv.total.toLocaleString('en-IN')} (${inv.place_of_supply === 'intra' ? 'Intra-State' : 'Inter-State'})`,
    status: inv.status || 'Paid',
    lastSeen: inv.date || 'Recent',
  }))

  const handleSelectUser = (u: User) => {
    const matched = invoices.find(
      (inv) =>
        inv.client_name === u.name ||
        inv.client_email === u.id ||
        inv.invoice_number === u.name
    )
    if (matched) {
      setSelectedInvoice(matched)
    } else if (invoices.length > 0) {
      setSelectedInvoice(invoices[0])
    }
  }

  const handleDeleteInvoice = async (invoice: InvoiceRecord) => {
    if (!window.confirm(`Remove invoice ${invoice.invoice_number}? It will also be removed from the Google Sheet.`)) return
    const res = await fetch('/api/invoice', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ invoiceNumber: invoice.invoice_number }),
    })
    if (res.ok) {
      setInvoices((current) => current.filter((item) => item.invoice_number !== invoice.invoice_number))
      setSelectedInvoice(null)
      window.dispatchEvent(new CustomEvent('invoice-created'))
    } else {
      const data = await res.json().catch(() => ({}))
      alert(data.error || 'Failed to remove invoice')
    }
  }

  // Sync Overview Invoices to Google Sheet & Local DB
  const handleSyncToSheet = async () => {
    setIsSyncing(true)
    setSyncStatus({ type: null, message: '' })
    try {
      const res = await fetch('/api/sheet/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sheetId, syncAll: true }),
      })
      const data = await res.json()
      if (res.ok) {
        setSyncStatus({
          type: 'success',
          message: `Synced ${data.syncedCount || invoices.length} overview invoices to Sheet (${data.sheetId}) and saved locally!`,
        })
        if (data.sheetId) setSheetId(data.sheetId)
      } else {
        setSyncStatus({
          type: 'error',
          message: data.error || 'Failed to sync with Google Sheet',
        })
      }
    } catch {
      setSyncStatus({
        type: 'error',
        message: 'Network error connecting to Sheet sync endpoint',
      })
    } finally {
      setIsSyncing(false)
      setTimeout(() => {
        setSyncStatus((prev) => (prev.type === 'success' ? { type: null, message: '' } : prev))
      }, 6000)
    }
  }

  // Save new Sheet ID or URL
  const handleSaveSheetId = async () => {
    if (!sheetInput.trim()) return
    setIsSavingSheet(true)
    try {
      const res = await fetch('/api/sheet/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sheetId: sheetInput.trim(), syncAll: true }),
      })
      const data = await res.json()
      if (res.ok && data.sheetId) {
        setSheetId(data.sheetId)
        setIsEditingSheet(false)
        setSyncStatus({
          type: 'success',
          message: `Sheet ID updated to ${data.sheetId} and overview synced!`,
        })
      }
    } catch {
      setSyncStatus({
        type: 'error',
        message: 'Failed to update Google Sheet ID',
      })
    } finally {
      setIsSavingSheet(false)
    }
  }

  // Export Overview data locally as CSV
  const handleExportCSV = () => {
    const headers = [
      'Invoice Number',
      'Date',
      'Client Name',
      'Client Email',
      'Client GSTIN',
      'Description',
      'Amount (₹)',
      'GST Rate (%)',
      'CGST (₹)',
      'SGST (₹)',
      'IGST (₹)',
      'Total (₹)',
      'Place of Supply',
      'Status',
    ]

    const rows = invoices.map((inv) => [
      `"${inv.invoice_number}"`,
      `"${inv.date}"`,
      `"${(inv.client_name || '').replace(/"/g, '""')}"`,
      `"${(inv.client_email || '').replace(/"/g, '""')}"`,
      `"${inv.client_gstin || ''}"`,
      `"${(inv.description || '').replace(/"/g, '""')}"`,
      inv.amount,
      inv.gst_rate,
      inv.cgst,
      inv.sgst,
      inv.igst,
      inv.total,
      `"${inv.place_of_supply}"`,
      `"${inv.status}"`,
    ])

    const csvContent =
      'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n')
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement('a')
    link.setAttribute('href', encodedUri)
    link.setAttribute('download', `indieos-invoices-${userEmail.replace(/[^a-zA-Z0-9]/g, '_')}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // Export Overview data locally as JSON
  const handleExportJSON = () => {
    const payload = {
      user_email: userEmail,
      user_name: userName,
      sheet_id: sheetId,
      exported_at: new Date().toISOString(),
      invoice_count: invoices.length,
      invoices,
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `indieos-invoices-backup-${userEmail.replace(/[^a-zA-Z0-9]/g, '_')}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-8">
      {/* Top Welcome Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-extrabold tracking-tight text-white">
              Welcome back, {userName || 'Partner'}
            </h1>
            <span className="flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-0.5 text-xs font-semibold text-emerald-400 border border-emerald-500/30">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Full Access</span>
            </span>
          </div>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            IndieOS Invoicing Engine — Real-time Google Sheet Sync • Universal GST analytics &amp; local offline storage
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/dashboard/invoice"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/35 hover:-translate-y-0.5 transition-all no-underline"
          >
            <Plus className="h-4 w-4" />
            <span>Create Invoice</span>
          </Link>

          <Link
            href="/dashboard/guide"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors no-underline"
          >
            <BookOpen className="h-4 w-4 text-indigo-400" />
            <span>Notion Workspace</span>
          </Link>

          {sheetId && (
            <a
              href={`https://docs.google.com/spreadsheets/d/${sheetId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-all no-underline"
            >
              <FileSpreadsheet className="h-4 w-4 text-emerald-400" />
              <span>Open Google Sheet</span>
              <ExternalLink className="h-3.5 w-3.5 text-emerald-400/80" />
            </a>
          )}
        </div>
      </div>

      {/* Sync Status Alert Banner */}
      {syncStatus.message && (
        <div
          className={`flex items-center justify-between rounded-xl p-4 border text-sm transition-all animate-in fade-in slide-in-from-top-2 ${
            syncStatus.type === 'success'
              ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
              : 'bg-red-950/40 border-red-500/40 text-red-200'
          }`}
        >
          <div className="flex items-center gap-2.5">
            {syncStatus.type === 'success' ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
            ) : (
              <X className="h-5 w-5 text-red-400 shrink-0" />
            )}
            <span>{syncStatus.message}</span>
          </div>
          <button
            onClick={() => setSyncStatus({ type: null, message: '' })}
            className="text-xs opacity-75 hover:opacity-100 p-1"
          >
            ✕
          </button>
        </div>
      )}

      {/* Sheet & Local Database Sync Integration Bar */}
      <div className="glass rounded-2xl p-6 border border-indigo-500/20 bg-gradient-to-r from-indigo-950/25 via-purple-950/20 to-slate-900/40">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-1.5 flex-1">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <FileSpreadsheet className="h-4 w-4" />
              </div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span>Google Sheet Sync &amp; Local Persistence</span>
                <span className="flex items-center gap-1 text-[0.7rem] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/25">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Synced with User ID: {userEmail}
                </span>
              </h2>
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              All overview records are tied to your login account and saved locally in <code className="text-indigo-300">.dev-db.json</code>. Changes sync directly to your connected Google Sheet.
            </p>

            {/* Current Sheet ID display / edit */}
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[var(--text-subtle)] font-medium">Linked Sheet ID:</span>
              {isEditingSheet ? (
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <input
                    type="text"
                    value={sheetInput}
                    onChange={(e) => setSheetInput(e.target.value)}
                    placeholder="Enter Google Sheet ID or URL..."
                    className="rounded-lg border border-indigo-500/50 bg-black/60 px-3 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-400 min-w-[280px]"
                  />
                  <button
                    onClick={handleSaveSheetId}
                    disabled={isSavingSheet}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>{isSavingSheet ? 'Saving...' : 'Save'}</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsEditingSheet(false)
                      setSheetInput(sheetId)
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1.5 text-xs text-white hover:bg-white/15"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <code className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-mono text-emerald-300 border border-white/5">
                    {sheetId}
                  </code>
                  <button
                    onClick={() => setIsEditingSheet(true)}
                    className="inline-flex cursor-pointer items-center gap-1 text-[0.7rem] text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    <Edit3 className="h-3 w-3" />
                    <span>Change ID</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons: Sync to Sheet, Export CSV, Export JSON */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={handleSyncToSheet}
              disabled={isSyncing}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-emerald-600/20 hover:from-emerald-500 hover:to-teal-500 transition-all disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Syncing to Sheet...' : 'Sync All to Google Sheet'}</span>
            </button>

            <button
              onClick={handleExportCSV}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs font-medium text-white hover:bg-white/10 transition-colors"
              title="Download CSV for Google Sheets or Excel"
            >
              <Download className="h-3.5 w-3.5 text-indigo-400" />
              <span>Save Locally (CSV)</span>
            </button>

            <button
              onClick={handleExportJSON}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs font-medium text-white hover:bg-white/10 transition-colors"
              title="Download full JSON backup"
            >
              <Database className="h-3.5 w-3.5 text-cyan-400" />
              <span>Backup JSON</span>
            </button>
          </div>
        </div>
      </div>

      {/* Top Banner: License & Sync Info */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="glass rounded-2xl p-5 border border-white/10">
          <span className="text-[0.7rem] font-bold uppercase tracking-wider text-[var(--text-subtle)]">
            GST Engine
          </span>
          <div className="mt-2 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xl font-bold text-white">GST Engine Active</span>
          </div>
          <p className="mt-1 text-xs text-[var(--text-muted)] font-mono truncate">
            {user?.license_key || 'LIC-UNIVERSAL-GST-2026'}
          </p>
        </div>

        <div className="glass rounded-2xl p-5 border border-white/10">
          <span className="text-[0.7rem] font-bold uppercase tracking-wider text-[var(--text-subtle)]">
            Personal Google Drive
          </span>
          <div className="mt-2 text-xl font-bold text-white">
            {sheetId ? 'Workspace Linked' : 'Real-Time Sync Ready'}
          </div>
          <p className="mt-1 text-xs text-[var(--text-muted)] truncate font-mono">
            {sheetId ? `Sheet ID: ${sheetId.slice(0, 14)}...` : 'Direct real-time Google Sheet sync'}
          </p>
        </div>

        <div className="glass rounded-2xl p-5 border border-white/10">
          <span className="text-[0.7rem] font-bold uppercase tracking-wider text-[var(--text-subtle)]">
            Local Storage &amp; Login
          </span>
          <div className="mt-2 truncate text-base font-bold text-white">
            {userEmail}
          </div>
          <p className="mt-1 text-xs text-indigo-400 flex items-center gap-1">
            <HardDrive className="h-3 w-3" />
            <span>{invoices.length} invoices saved in .dev-db.json</span>
          </p>
        </div>
      </div>

      {/* Visual Analytics Graphs & Pie Charts */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Turnover &amp; Tax Analytics</h2>
          <span className="text-xs text-[var(--text-muted)]">Automatic calculations from recorded invoices</span>
        </div>
        <AnalyticsCharts invoices={invoices} />
      </div>

      {/* Interactive Client Directory & Recent Invoices with Blobatar Face Avatars */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <ReceiptText className="h-5 w-5 text-indigo-400" />
              <span>Clients &amp; Recent Invoices ({invoices.length})</span>
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Click any row below to view full itemized tax breakdown (CGST, SGST, IGST &amp; GSTIN)
            </p>
          </div>
          <div className="text-xs text-[var(--text-subtle)] flex items-center gap-2">
            <span>Powered by <strong>Blobatar</strong> static avatar generator</span>
          </div>
        </div>

        {/* UserTable with Bloavatar icons */}
        <UserTable
          users={tableUsers}
          caption="Logged invoices and billed entities"
          onSelectUser={handleSelectUser}
        />
      </div>

      {/* Detailed Invoice Breakdown Modal */}
      <InvoiceDetailModal
        invoice={selectedInvoice}
        onClose={() => setSelectedInvoice(null)}
        onDelete={handleDeleteInvoice}
      />
    </div>
  )
}
