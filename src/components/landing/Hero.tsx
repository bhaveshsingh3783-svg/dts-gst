import ScrollReveal from './ScrollReveal'

export default function Hero() {
  return (
    <header className="relative overflow-hidden pt-[220px] pb-[140px] text-center max-md:pt-[180px] max-md:pb-[100px]">
      {/* Ambient glows */}
      <div
        className="pointer-events-none absolute top-[-10%] left-1/2 z-0 h-full w-[120%] -translate-x-1/2"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(99,102,241,0.15) 0%, transparent 70%)',
        }}
      />
      <div
        className="pointer-events-none absolute top-[10%] left-[-10%] h-[600px] w-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)',
          filter: 'blur(80px)',
          animation: 'blobFloat 20s ease-in-out infinite',
        }}
      />
      <div
        className="pointer-events-none absolute top-[20%] right-[-15%] h-[500px] w-[500px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.05) 0%, transparent 70%)',
          filter: 'blur(80px)',
          animation: 'blobFloat 25s ease-in-out infinite reverse',
        }}
      />

      {/* SVG organic blobs */}
      <svg
        viewBox="0 0 800 400"
        className="pointer-events-none absolute top-[5%] left-[-5%] z-0 w-[60%] opacity-[0.03]"
        preserveAspectRatio="none"
      >
        <path
          d="M421,67 C550,30 680,100 720,200 C760,300 680,380 550,370 C420,360 300,320 250,250 C200,180 292,104 421,67Z"
          fill="rgba(99,102,241,1)"
        />
      </svg>
      <svg
        viewBox="0 0 600 400"
        className="pointer-events-none absolute right-[-5%] bottom-0 z-0 w-[50%] opacity-[0.025]"
        preserveAspectRatio="none"
      >
        <path
          d="M300,20 C430,10 550,80 560,200 C570,320 470,380 340,370 C210,360 100,310 80,200 C60,90 170,30 300,20Z"
          fill="rgba(6,182,212,1)"
        />
      </svg>

      <div className="relative z-[2] mx-auto max-w-[1200px] px-6">
        <ScrollReveal>
          <div className="mb-9 inline-flex items-center gap-2.5 rounded-full border border-indigo-500/20 bg-indigo-500/8 px-5 py-2 text-[0.75rem] font-bold uppercase tracking-[0.15em] text-[var(--primary)]">
            <span className="h-2 w-2 rounded-full bg-[var(--success)] shadow-[0_0_12px_var(--success)]" style={{ animation: 'pulse 2s ease-in-out infinite' }} />
            <span>Universal Business Invoicing • FY 2025-26 Compliant</span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h1 className="mx-auto mb-7 max-w-[950px] text-[clamp(2.4rem,4.5vw,4.2rem)] font-extrabold leading-[1.18] tracking-[-0.03em] max-md:text-[clamp(2rem,7vw,2.8rem)]">
            <span className="gradient-text">GST Invoicing &amp; GSTR-1 Automation.</span>
            <br />
            Built for Every Indian Business.
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="mx-auto mb-[52px] max-w-[720px] text-[clamp(1.05rem,2vw,1.3rem)] font-normal leading-[1.7] text-[var(--text-muted)]">
            The automated, privacy-first invoicing system for businesses, freelancers, agencies, and professionals. Sign in with Google, issue GST-compliant invoices from your web dashboard, and write directly to your personal Google Sheet in real-time. Zero server storage — your financial data never leaves your Google Drive.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="mb-[72px] flex flex-wrap items-center justify-center gap-4 max-md:flex-col max-md:w-full">
            <a
              href="/login"
              className="inline-flex items-center justify-center gap-2 rounded-full px-9 py-[18px] text-[1.05rem] font-semibold text-white no-underline transition-all max-md:w-full max-md:max-w-[340px]"
              style={{
                background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                boxShadow: '0 6px 28px rgba(99,102,241,0.35)',
              }}
            >
              Open the Dashboard →
            </a>
            <a
              href="#calculator"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-med)] bg-white/[0.04] px-9 py-[18px] text-[1.05rem] font-medium text-[var(--text-muted)] no-underline transition-all hover:border-[var(--border-bright)] hover:bg-white/8 hover:text-[var(--text-primary)] max-md:w-full max-md:max-w-[340px]"
            >
              Try Calculator ↓
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <div className="flex flex-wrap items-center justify-center gap-9 max-md:gap-5">
            {[
              'Your Data Stays in Your Google Drive',
              'Real-Time Sheet Sync',
              'No Server Storage',
              'Works for Any Business',
            ].map((badge) => (
              <div key={badge} className="flex items-center gap-2 text-[0.85rem] font-medium text-[var(--text-subtle)]">
                <span className="text-base font-bold text-[var(--success)]">✓</span>
                <span>{badge}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </header>
  )
}
