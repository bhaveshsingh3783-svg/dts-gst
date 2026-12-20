import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--border-light)] bg-[var(--bg-surface)] pt-20 pb-10">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-16 grid grid-cols-[2fr_1fr_1fr] gap-12 text-left max-md:grid-cols-1">
          {/* Brand & info */}
          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-[0.8rem] font-extrabold text-white">
                I
              </div>
              <div className="text-[1.05rem] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                IndieOS
              </div>
            </div>
            <p className="mb-4 max-w-[360px] text-[0.88rem] leading-[1.65] text-[var(--text-subtle)]">
              GST Invoicing &amp; Compliance Engine for Every Indian Business.
              Operated by Bhavesh Singh on <strong className="text-[var(--text-muted)]">veyo.shop</strong>.
            </p>
            <p className="text-[0.82rem] text-[var(--text-subtle)]">
              Contact:{' '}
              <a href="tel:+918269622993" className="text-[var(--text-muted)] transition-colors hover:text-white">
                +91 8269622993
              </a>{' '}
              ·{' '}
              <a href="mailto:support@veyo.shop" className="text-[var(--text-muted)] transition-colors hover:text-white">
                support@veyo.shop
              </a>
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-5 text-[0.85rem] font-bold uppercase tracking-[0.05em] text-[var(--text-primary)]">
              Navigation
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: 'Features', href: '#features' },
                { label: 'Tax Calculator', href: '#calculator' },
                { label: 'Sheet Architecture', href: '#sheet-demo' },
                { label: 'About Founder', href: '#founder' },
                { label: 'Access', href: '#pricing' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[0.88rem] text-[var(--text-subtle)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h4 className="mb-5 text-[0.85rem] font-bold uppercase tracking-[0.05em] text-[var(--text-primary)]">
              Legal &amp; Support
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: 'Help Center & FAQ', href: '/faq.html' },
                { label: 'Terms of Service', href: '/legal.html' },
                { label: 'Privacy Policy', href: '/legal.html#privacy' },
                { label: 'Refund Policy', href: '/legal.html#refund' },
                { label: 'Customer Access', href: '/dashboard' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[0.88rem] text-[var(--text-subtle)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-light)] pt-7 text-[0.8rem] text-[var(--text-subtle)]">
          <div>© 2026 IndieOS by Bhavesh Singh (veyo.shop). All rights reserved.</div>
          <div>Made with precision in India</div>
        </div>
      </div>
    </footer>
  )
}
