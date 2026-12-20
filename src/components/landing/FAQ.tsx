'use client'

import { useState } from 'react'
import ScrollReveal, { StaggeredReveal } from './ScrollReveal'

const FAQ_ITEMS = [
  {
    question: 'Who is IndieOS built for?',
    answer:
      'IndieOS is built for every Indian business that needs GST-compliant invoicing — freelancers, agencies, consultants, startups, sole proprietors, partnerships, private limited companies, e-commerce sellers, manufacturers, and service providers. If you have a GSTIN or need to generate invoices, IndieOS works for you.',
  },
  {
    question: 'Where is my financial data stored?',
    answer:
      'Your data is stored EXCLUSIVELY in your own personal Google Sheet inside your own Google Drive. When you sign in through our dashboard and create an invoice, it writes directly to your Sheet in real-time via the Google Sheets API. We never store, cache, or transmit your invoice data on our servers. You maintain 100% ownership and control.',
  },
  {
    question: 'How does the real-time sync work?',
    answer:
      'After signing in with your Google account, our dashboard connects to your personal Google Sheet via OAuth. Every invoice you create from the web interface is appended directly to your Sheet\'s INVOICE_GEN tab instantly. You can open your Google Sheet at any time and see the data there immediately.',
  },
  {
    question: 'What is the Notion workspace template?',
    answer:
      'The Notion workspace is a bonus business management template included with your purchase. It provides structured pages for client management, project tracking, expense logging, and business planning. It works alongside your Google Sheet engine but your actual invoice data always stays in your Sheet.',
  },
  {
    question: 'Does IndieOS file my tax returns automatically?',
    answer:
      'No. IndieOS prepares invoice log records and formats a GSTR-1 JSON draft ready for the government offline utility. You remain responsible for reviewing and filing through the official GST portal or with your Chartered Accountant.',
  },
  {
    question: 'Does this replace hiring a Chartered Accountant?',
    answer:
      'No. It is an operational automation tool that saves hours of manual data entry for any business size. We always advise consulting a qualified CA for statutory filing and audit compliance.',
  },
  {
    question: 'How do I access the product?',
    answer:
      'Sign in with Google to access the full web dashboard, create invoices that sync to your Sheet in real-time, open the Notion workspace template, download the tax checklist, and view the setup guide.',
  },
  {
    question: 'Can I reach out for support?',
    answer:
      'Yes. Direct founder support via WhatsApp/Phone (+91 8269622993) and email (support@veyo.shop / bhaveshsingh3783@gmail.com).',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx))
  }

  return (
    <section className="py-[120px] max-md:py-20" id="faq">
      <div className="relative z-[2] mx-auto max-w-[1200px] px-6">
        <ScrollReveal>
          <div className="mb-20 text-center max-md:mb-12">
            <span className="mb-6 inline-block rounded-full border border-indigo-500/20 bg-indigo-500/6 px-[18px] py-2 text-[0.75rem] font-bold uppercase tracking-[0.15em] text-[var(--primary)]">
              Got Questions?
            </span>
            <h2 className="mb-4 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--text-primary)] max-md:text-[clamp(1.8rem,5vw,2.5rem)]">
              Frequently Asked Questions
            </h2>
            <p className="mx-auto max-w-[600px] text-[1.1rem] font-normal text-[var(--text-muted)]">
              Everything you need to know about our privacy-first, Google Drive-powered invoicing engine.
            </p>
          </div>
        </ScrollReveal>

        <StaggeredReveal className="mx-auto flex max-w-[800px] flex-col gap-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={idx}
                className="reveal-child glass overflow-hidden rounded-[var(--radius-lg)] border-[var(--border-light)] transition-all duration-300 hover:border-[var(--border-bright)]"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 p-6 text-left text-[1.05rem] font-semibold tracking-[-0.01em] text-[var(--text-primary)] transition-colors hover:text-white"
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <span
                    className={`shrink-0 text-[1.4rem] leading-none transition-transform duration-400 ease-[var(--smooth)] ${
                      isOpen ? 'rotate-45 text-[var(--primary)]' : 'text-[var(--text-subtle)]'
                    }`}
                  >
                    +
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-400 ease-[var(--smooth)] ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 text-[0.95rem] leading-[1.7] text-[var(--text-muted)]">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </StaggeredReveal>
      </div>
    </section>
  )
}
