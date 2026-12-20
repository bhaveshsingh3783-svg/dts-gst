'use client'

import React from 'react'
import type { InvoiceRecord } from '@/lib/db'
import { X, CheckCircle, FileText, Calendar, Building, Copy, Trash2 } from 'lucide-react'

interface InvoiceDetailModalProps {
  invoice: InvoiceRecord | null
  onClose: () => void
  onDelete?: (invoice: InvoiceRecord) => void
}

export default function InvoiceDetailModal({ invoice, onClose, onDelete }: InvoiceDetailModalProps) {
  if (!invoice) return null

  const copyToClipboard = () => {
    const text = `Invoice #${invoice.invoice_number} | ${invoice.client_name} | Total: ₹${invoice.total.toLocaleString('en-IN')} (Base: ₹${invoice.amount.toLocaleString('en-IN')}, GST: ₹${(invoice.total - invoice.amount).toLocaleString('en-IN')})`
    navigator.clipboard.writeText(text)
    alert('Invoice summary copied to clipboard!')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="glass relative w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/15 bg-gradient-to-b from-slate-900/95 to-slate-950/95 text-white animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-400 border border-indigo-500/20">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold">{invoice.invoice_number}</h3>
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-400 border border-emerald-500/20">
                  {invoice.status || 'Paid'}
                </span>
              </div>
              <p className="text-xs text-[var(--text-muted)] flex items-center gap-1.5 mt-0.5">
                <Calendar className="h-3 w-3" />
                <span>{invoice.date}</span>
                <span>•</span>
                <span>GST Compliant</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="cursor-pointer rounded-full p-1.5 text-[var(--text-muted)] hover:bg-white/10 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Client & Metadata */}
        <div className="my-5 space-y-4">
          <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-4">
            <div className="text-[0.68rem] font-semibold uppercase tracking-wider text-[var(--text-subtle)] flex items-center gap-1.5 mb-2">
              <Building className="h-3 w-3 text-indigo-400" />
              <span>Billed Entity</span>
            </div>
            <div className="text-sm font-bold text-white">{invoice.client_name}</div>
            <div className="text-xs text-[var(--text-muted)] mt-0.5">{invoice.client_email}</div>
            {invoice.client_gstin && (
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-indigo-500/10 px-2.5 py-1 text-xs font-mono text-indigo-300 border border-indigo-500/20">
                <span>GSTIN: {invoice.client_gstin}</span>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-4">
            <div className="text-[0.68rem] font-semibold uppercase tracking-wider text-[var(--text-subtle)] mb-1.5">
              Service Description
            </div>
            <p className="text-xs text-white/90 leading-relaxed">
              {invoice.description || 'Professional consultancy and digital services'}
            </p>
          </div>

          {/* Detailed Tax Breakdown Box */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-2.5">
            <div className="flex justify-between text-xs text-[var(--text-muted)]">
              <span>Taxable Base Value</span>
              <span className="font-semibold text-white">₹{invoice.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
            </div>

            <div className="flex justify-between text-xs text-[var(--text-muted)]">
              <span>GST Rate Applied</span>
              <span className="font-semibold text-white">{invoice.gst_rate}%</span>
            </div>

            {invoice.place_of_supply === 'intra' ? (
              <>
                <div className="flex justify-between text-xs text-cyan-400/90">
                  <span>Central GST (CGST {invoice.gst_rate / 2}%)</span>
                  <span>₹{invoice.cgst.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-xs text-indigo-400/90">
                  <span>State GST (SGST {invoice.gst_rate / 2}%)</span>
                  <span>₹{invoice.sgst.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
              </>
            ) : (
              <div className="flex justify-between text-xs text-purple-400/90">
                <span>Integrated GST (IGST {invoice.gst_rate}%)</span>
                <span>₹{invoice.igst.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>
            )}

            <div className="border-t border-white/10 pt-2.5 mt-2 flex justify-between items-center text-sm font-bold">
              <span className="text-[var(--text-muted)]">Grand Total (INR)</span>
              <span className="text-xl text-[var(--secondary)]">₹{invoice.total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex items-center gap-3 pt-2">
          {onDelete && (
            <button
              type="button"
              onClick={() => onDelete(invoice)}
              className="flex cursor-pointer items-center justify-center rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs font-semibold text-red-300 hover:bg-red-500/20 transition-colors"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span className="ml-2">Remove</span>
            </button>
          )}
          <button
            onClick={copyToClipboard}
            className="flex-1 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>Copy Summary</span>
          </button>
          <button
            onClick={onClose}
            className="flex-1 flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] py-3 text-xs font-semibold text-white shadow-lg hover:brightness-110 transition-all"
          >
            <CheckCircle className="h-3.5 w-3.5" />
            <span>Close Details</span>
          </button>
        </div>
      </div>
    </div>
  )
}
