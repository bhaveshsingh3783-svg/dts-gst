import ScrollReveal from './ScrollReveal'

export default function FounderSection() {
  return (
    <>
      <section className="py-[120px] max-md:py-20" id="founder">
        <div className="relative z-[2] mx-auto max-w-[1200px] px-6">
          <ScrollReveal>
            <div className="glass rounded-[var(--radius-xl)] p-16 grid grid-cols-[260px_1fr] gap-16 items-center text-left max-md:grid-cols-1 max-md:p-9 max-md:text-center">
              <div className="text-center">
                <div className="mx-auto mb-5 h-40 w-40 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] p-[3px]">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-[var(--bg-base)] text-[2.8rem] font-black tracking-[-0.03em] text-white">
                    BS
                  </div>
                </div>
                <div className="text-[1.3rem] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                  Bhavesh Singh
                </div>
                <div className="mt-1 text-[0.85rem] font-medium text-[var(--text-muted)]">
                  Founder &amp; Lead Architect — Veyo
                </div>
              </div>

              <div>
                <h3 className="mb-5 text-[2rem] font-bold tracking-[-0.03em] text-[var(--text-primary)] max-md:text-[1.75rem]">
                  Built for Indian Businesses &amp; Modern Builders
                </h3>
                <p className="mb-8 text-[1.05rem] leading-[1.7] text-[var(--text-muted)]">
                  Veyo (<strong className="text-white">veyo.shop</strong>) builds high-performance operational systems for Indian enterprises, agencies, startups, small businesses, sole proprietors, and independent professionals. IndieOS was created out of frustration with expensive recurring subscriptions and opaque cloud software that locks away your financial data. With IndieOS, every invoice writes directly and transparently into your personal Google Sheet in real time. You get 100% data ownership, zero server storage, and unmatched privacy.
                </p>

                <div className="flex flex-wrap gap-3 max-md:justify-center">
                  <a
                    href="tel:+918269622993"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-med)] bg-white/[0.04] px-5 py-2.5 text-[0.82rem] font-medium text-[var(--text-primary)] transition-all duration-350 ease-[var(--spring)] hover:-translate-y-0.5 hover:border-[var(--border-bright)] hover:bg-white/[0.08]"
                  >
                    <span>📞</span>
                    <span>+91 8269622993</span>
                  </a>
                  <a
                    href="mailto:support@veyo.shop"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-med)] bg-white/[0.04] px-5 py-2.5 text-[0.82rem] font-medium text-[var(--text-primary)] transition-all duration-350 ease-[var(--spring)] hover:-translate-y-0.5 hover:border-[var(--border-bright)] hover:bg-white/[0.08]"
                  >
                    <span>💼</span>
                    <span>support@veyo.shop</span>
                  </a>
                  <a
                    href="mailto:bhaveshsingh3783@gmail.com"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-med)] bg-white/[0.04] px-5 py-2.5 text-[0.82rem] font-medium text-[var(--text-primary)] transition-all duration-350 ease-[var(--spring)] hover:-translate-y-0.5 hover:border-[var(--border-bright)] hover:bg-white/[0.08]"
                  >
                    <span>✉️</span>
                    <span>bhaveshsingh3783@gmail.com</span>
                  </a>
                  <div className="inline-flex cursor-default items-center gap-2 rounded-full border border-[var(--border-med)] bg-white/[0.04] px-5 py-2.5 text-[0.82rem] font-medium text-[var(--text-primary)]">
                    <span>📍</span>
                    <span>Madhya Pradesh, India</span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Wave divider */}
      <div className="-my-0.5 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="block h-20 w-full">
          <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill="rgba(255,255,255,0.02)" />
          <path d="M0,50 C360,10 720,70 1080,30 C1260,15 1380,45 1440,50 L1440,80 L0,80 Z" fill="rgba(255,255,255,0.015)" />
        </svg>
      </div>
    </>
  )
}
