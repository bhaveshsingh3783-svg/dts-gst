import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import InvoiceForm from '@/components/InvoiceForm'

export const instant = false

export default async function InvoicePage() {
  const session = await auth()
  if (!session?.user?.email) redirect('/login')

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-2 text-3xl font-bold tracking-tight text-white">
        Create Invoice
      </h1>
      <p className="mb-8 text-[var(--text-muted)]">
        Fill in the details below. The invoice will be written directly to your connected Google Sheet.
      </p>
      <InvoiceForm />
    </div>
  )
}
