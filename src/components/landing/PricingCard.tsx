import ScrollReveal from './ScrollReveal'

export default function PricingCard() {
  return (
    <section className="py-[120px] text-center max-md:py-20" id="pricing">
      <div className="relative z-[2] mx-auto max-w-[1200px] px-6">
        <ScrollReveal>
          <div className="mb-20 text-center max-md:mb-12">
            <span className="mb-6 inline-block rounded-full border border-indigo-500/20 bg-indigo-500/6 px-[18px] py-2 text-[0.75rem] font-bold uppercase tracking-[0.15em] text-[var(--primary)]">
              Included Access
            </span>
            <h2 className="mb-4 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--text-primary)] max-md:text-[clamp(1.8rem,5vw,2.5rem)]">
              Full Product Access.<br />No Checkout.
            </h2>
            <p className="mx-auto max-w-[620px] text-[1.1rem] font-normal text-[var(--text-muted)]">
              Everything businesses, freelancers, agencies, and consultants need to automate GST invoicing and tax compliance with zero server storage.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="glass relative mx-auto max-w-[560px] rounded-[var(--radius-xl)] border-indigo-500/20 p-14 text-left shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.15),0_0_80px_rgba(99,102,241,0.08)] max-md:p-7">
            {/* Launch tag */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)] px-6 py-2 text-[0.72rem] font-bold uppercase tracking-[0.1em] text-white shadow-[0_4px_20px_rgba(99,102,241,0.4)] whitespace-nowrap">
              Universal Access
            </div>

            <div className="my-7 text-[4.5rem] font-black leading-none tracking-[-0.05em] text-white max-md:text-[3.5rem]" style={{ fontVariantNumeric: 'tabular-nums' }}>
              Free
            </div>
            <p className="text-[0.92rem] text-[var(--text-muted)]">
              Full 1-Year License · Sign in to open your dashboard
            </p>

            <ul className="my-10 flex flex-col gap-4 text-left">
              {[
                'Full GST Invoice Engine for any business type',
                'Notion Business Workspace Template (Bonus)',
                'Real-time Google Sheet sync from web dashboard',
                'Section 44ADA analytics (for eligible professionals)',
                'GSTR-1 JSON export for government filing',
                'Drive PDF invoice generation & Gmail dispatch',
                'Zero server data storage — 100% Google Drive privacy',
                'Direct founder support · Continuous updates',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[0.95rem] leading-[1.5] text-[var(--text-muted)]">
                  <span className="mt-[1px] shrink-0 text-[1.1rem] font-bold text-[var(--success)]">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <a
              href="/login"
              id="pricing-access-btn"
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)] px-9 py-5 text-[1.1rem] font-bold text-white shadow-[0_6px_28px_rgba(99,102,241,0.35)] transition-all duration-350 ease-[var(--spring)] hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_10px_40px_rgba(99,102,241,0.5)]"
            >
              Open the Dashboard →
            </a>
            <p className="mt-4 text-center text-[0.78rem] text-[var(--text-subtle)]">
              No checkout required.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
