import ScrollReveal, { StaggeredReveal } from './ScrollReveal'

export default function FeaturesBento() {
  return (
    <section className="relative overflow-hidden py-[120px] max-md:py-20" id="features">
      {/* Ambient background glows */}
      <div
        className="pointer-events-none absolute left-[5%] top-[20%] h-[400px] w-[400px] rounded-full filter blur-[80px]"
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)',
        }}
      />
      <div
        className="pointer-events-none absolute bottom-[10%] right-[5%] h-[350px] w-[350px] rounded-full filter blur-[80px]"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-[2] mx-auto max-w-[1200px] px-6">
        <ScrollReveal>
          <div className="mb-20 text-center max-md:mb-12">
            <span className="mb-6 inline-block rounded-full border border-indigo-500/20 bg-indigo-500/6 px-[18px] py-2 text-[0.75rem] font-bold uppercase tracking-[0.15em] text-[var(--primary)]">
              Engine Capabilities
            </span>
            <h2 className="mb-4 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--text-primary)] max-md:text-[clamp(1.8rem,5vw,2.5rem)]">
              Built for Every Indian Business
            </h2>
            <p className="mx-auto max-w-[650px] text-[1.1rem] font-normal text-[var(--text-muted)]">
              Whether you are a freelancer, agency, startup, sole proprietor, e-commerce seller, or private limited company—IndieOS replaces bloated recurring subscriptions with a private, real-time Google Sheet engine you own forever.
            </p>
          </div>
        </ScrollReveal>

        <StaggeredReveal className="grid grid-cols-3 gap-4 [grid-auto-rows:minmax(220px,auto)] max-lg:grid-cols-2 max-md:grid-cols-1">
          {/* Card 1 – WIDE (Privacy Architecture - requested specifically) */}
          <div className="reveal-child glass group col-span-2 flex flex-col justify-end overflow-hidden rounded-[var(--radius-lg)] p-9 text-left transition-all duration-400 ease-[var(--spring)] hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-[0_16px_48px_rgba(16,185,129,0.1),inset_0_1px_0_rgba(255,255,255,0.2)] max-md:col-span-1">
            <div className="mb-3 flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.15em] text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Privacy Architecture
            </div>
            <div className="mb-5 text-[2.2rem]">🛡️</div>
            <h3 className="mb-2.5 text-[1.25rem] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
              Zero Server Storage
            </h3>
            <p className="text-[0.95rem] font-normal leading-[1.65] text-[var(--text-muted)]">
              Your invoices write directly to your personal Google Sheet via API. We never see, store, or transmit your financial data. Everything stays in your Drive with 100% data sovereignty.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1.5 text-[0.72rem] font-semibold whitespace-nowrap text-emerald-300">
                Direct OAuth 2.0
              </span>
              <span className="text-[0.8rem] text-[var(--text-subtle)]">→</span>
              <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1.5 text-[0.72rem] font-semibold whitespace-nowrap text-emerald-300">
                Zero Cloud DB
              </span>
              <span className="text-[0.8rem] text-[var(--text-subtle)]">→</span>
              <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1.5 text-[0.72rem] font-semibold whitespace-nowrap text-emerald-300">
                100% Client-Owned Sheet
              </span>
            </div>
          </div>

          {/* Card 2 – TALL (Compliance) */}
          <div className="reveal-child glass group row-span-2 flex flex-col justify-end overflow-hidden rounded-[var(--radius-lg)] p-9 text-left transition-all duration-400 ease-[var(--spring)] hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_16px_48px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.2)] max-lg:row-span-1 max-md:row-span-1">
            <div className="mb-3 text-[0.7rem] font-bold uppercase tracking-[0.15em] text-[var(--primary)]">
              Statutory Compliance
            </div>
            <div className="mb-5 text-[2.2rem]">📊</div>
            <h3 className="mb-2.5 text-[1.25rem] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
              GSTR-1 JSON Exporter
            </h3>
            <p className="text-[0.9rem] font-normal leading-[1.65] text-[var(--text-muted)]">
              Compiles B2B, B2C, and export invoice rows into structured JSON format ready for instant import into the official GST Offline Tool or for handoff to your CA.
            </p>
            <div className="mt-4 overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--border-light)] bg-black/40 p-4 font-mono text-[0.72rem] leading-[1.7] text-[var(--text-muted)]">
              <div><span className="text-[var(--secondary)]">&quot;gstin&quot;</span>: <span className="text-[var(--success)]">&quot;27XXXXX1234F1Z5&quot;</span>,</div>
              <div><span className="text-[var(--secondary)]">&quot;fp&quot;</span>: <span className="text-[var(--success)]">&quot;042026&quot;</span>,</div>
              <div><span className="text-[var(--secondary)]">&quot;b2b&quot;</span>: [&#123;</div>
              <div className="pl-3"><span className="text-[var(--secondary)]">&quot;ctin&quot;</span>: <span className="text-[var(--success)]">&quot;07AABCH5678K1Z2&quot;</span>,</div>
              <div className="pl-3"><span className="text-[var(--secondary)]">&quot;inv&quot;</span>: [&#123;</div>
              <div className="pl-6"><span className="text-[var(--secondary)]">&quot;inum&quot;</span>: <span className="text-[var(--success)]">&quot;INV-2026-002&quot;</span>,</div>
              <div className="pl-6"><span className="text-[var(--secondary)]">&quot;val&quot;</span>: <span className="text-amber-400">141600.0</span>,</div>
              <div className="pl-6"><span className="text-[var(--secondary)]">&quot;pos&quot;</span>: <span className="text-[var(--success)]">&quot;07&quot;</span></div>
              <div className="pl-3">&#125;]</div>
              <div>&#125;]</div>
            </div>
          </div>

          {/* Card 3 - 1-Click Issue & Log */}
          <div className="reveal-child glass group flex flex-col justify-end overflow-hidden rounded-[var(--radius-lg)] p-9 text-left transition-all duration-400 ease-[var(--spring)] hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_16px_48px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.2)]">
            <div className="mb-3 text-[0.7rem] font-bold uppercase tracking-[0.15em] text-[var(--primary)]">
              Operational Speed
            </div>
            <div className="mb-5 text-[2.2rem]">⚡</div>
            <h3 className="mb-2.5 text-[1.25rem] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
              1-Click Issue &amp; Log
            </h3>
            <p className="text-[0.9rem] font-normal leading-[1.65] text-[var(--text-muted)]">
              Calculates IGST vs CGST/SGST splits dynamically based on Place of Supply, validates GSTINs, increments numbers, and logs rows atomically in real time.
            </p>
          </div>

          {/* Card 4 - Drive PDF Generation */}
          <div className="reveal-child glass group flex flex-col justify-end overflow-hidden rounded-[var(--radius-lg)] p-9 text-left transition-all duration-400 ease-[var(--spring)] hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_16px_48px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.2)]">
            <div className="mb-3 text-[0.7rem] font-bold uppercase tracking-[0.15em] text-[var(--primary)]">
              Document Automation
            </div>
            <div className="mb-5 text-[2.2rem]">📄</div>
            <h3 className="mb-2.5 text-[1.25rem] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
              Drive PDF Generation
            </h3>
            <p className="text-[0.9rem] font-normal leading-[1.65] text-[var(--text-muted)]">
              Merges invoice records into a professional GST tax invoice format and saves clean vector PDFs directly into your dedicated Google Drive archive.
            </p>
          </div>

          {/* Card 5 - Checksum GSTIN Validation */}
          <div className="reveal-child glass group flex flex-col justify-end overflow-hidden rounded-[var(--radius-lg)] p-9 text-left transition-all duration-400 ease-[var(--spring)] hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_16px_48px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.2)]">
            <div className="mb-3 text-[0.7rem] font-bold uppercase tracking-[0.15em] text-[var(--primary)]">
              Data Integrity
            </div>
            <div className="mb-5 text-[2.2rem]">🔒</div>
            <h3 className="mb-2.5 text-[1.25rem] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
              Luhn GSTIN Validation
            </h3>
            <p className="text-[0.9rem] font-normal leading-[1.65] text-[var(--text-muted)]">
              Built-in Luhn mod-36 checksum algorithm prevents costly filing errors by verifying buyer and seller 15-digit GSTINs before invoice generation.
            </p>
          </div>

          {/* Card 6 – WIDE (Universal Metrics & 44ADA) */}
          <div className="reveal-child glass group col-span-2 flex flex-col justify-end overflow-hidden rounded-[var(--radius-lg)] p-9 text-left transition-all duration-400 ease-[var(--spring)] hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_16px_48px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.2)] max-lg:col-span-1 max-md:col-span-1">
            <div className="mb-3 text-[0.7rem] font-bold uppercase tracking-[0.15em] text-[var(--primary)]">
              Intelligence
            </div>
            <div className="mb-5 text-[2.2rem]">💼</div>
            <h3 className="mb-2.5 text-[1.25rem] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
              Turnover &amp; Presumptive Tax Metrics
            </h3>
            <p className="text-[0.9rem] font-normal leading-[1.65] text-[var(--text-muted)]">
              Monitor monthly and quarterly revenue runs, track taxable threshold limits, and view Section 44ADA 50% presumptive income analytics for eligible professional services.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-[0.72rem] font-medium text-[var(--text-primary)]">
                Quarterly Run Rate
              </span>
              <span className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-[0.72rem] font-medium text-[var(--text-primary)]">
                State-Wise POS Breakdown
              </span>
              <span className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-[0.72rem] font-medium text-[var(--text-primary)]">
                Sec 44ADA Eligible Tracking
              </span>
            </div>
          </div>
        </StaggeredReveal>
      </div>
    </section>
  )
}
