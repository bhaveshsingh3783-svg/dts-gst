import { auth } from '@/lib/auth'
import {
  getUserByEmail,
  setUserSheetId,
  getUserInvoices,
  saveUserInvoice,
  updateUserInvoice,
  deleteUserInvoice,
  updateClient,
  deleteClient,
} from '@/lib/db'
import { appendInvoiceRow, replaceInvoiceRows } from '@/lib/google-sheets'

export async function GET() {
  const session = await auth()
  if (!session?.user?.email) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const invoices = await getUserInvoices(session.user.email)
  return new Response(JSON.stringify({ invoices }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  })
}

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user?.email) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const user = await getUserByEmail(session.user.email)

  const body = await req.json()

  // 1. Persist in database
  const savedInvoice = await saveUserInvoice(session.user.email, {
    invoice_number: body.invoice_number,
    date: body.date || new Date().toISOString().split('T')[0],
    client_name: body.client_name,
    client_email: body.client_email || `${body.client_name.toLowerCase().replace(/[^a-z0-9]/g, '')}@client.co`,
    client_gstin: body.client_gstin,
    description: body.description,
    amount: Number(body.amount) || 0,
    gst_rate: Number(body.gst_rate) || 18,
    cgst: Number(body.cgst) || 0,
    sgst: Number(body.sgst) || 0,
    igst: Number(body.igst) || 0,
    total: Number(body.total) || (Number(body.amount) || 0),
    place_of_supply: body.place_of_supply || 'intra',
    status: body.status || 'Paid',
  })

  // 2. Sync to Google Sheets if accessToken available
  let sheetId = user?.sheet_id || process.env.GOOGLE_SHEETS_TEMPLATE_ID || '13qxZc5Vci14MZE9NWQfad1p6h9j81jh4ovd9msCzQpM'
  if (!user?.sheet_id) {
    await setUserSheetId(session.user.email, sheetId)
  }

  if (session.accessToken) {
    try {
      await appendInvoiceRow(session.accessToken, sheetId, body)
    } catch (err) {
      console.warn('Google Sheets sync notice (non-fatal):', err)
    }
  }

  return new Response(
    JSON.stringify({
      success: true,
      sheetId,
      invoice: savedInvoice,
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    }
  )
}

async function syncRemainingInvoices(
  email: string,
  accessToken: string | undefined
): Promise<void> {
  const user = await getUserByEmail(email)
  const sheetId =
    user?.sheet_id ||
    process.env.GOOGLE_SHEETS_TEMPLATE_ID ||
    '13qxZc5Vci14MZE9NWQfad1p6h9j81jh4ovd9msCzQpM'
  const invoices = await getUserInvoices(email)
  if (accessToken) {
    await replaceInvoiceRows(
      accessToken,
      sheetId,
      invoices as unknown as Record<string, unknown>[]
    )
  }
}

export async function PATCH(req: Request) {
  const session = await auth()
  if (!session?.user?.email) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 })
  }

  const body = await req.json().catch(() => ({}))
  if (body.action === 'update-client') {
    if (!body.oldName || !body.name?.trim()) {
      return new Response(JSON.stringify({ error: 'Client name is required' }), { status: 400 })
    }
    const invoices = await updateClient(session.user.email, body.oldName, {
      name: body.name,
      gstin: body.gstin,
      place: body.place,
    })
    await syncRemainingInvoices(session.user.email, session.accessToken)
    return new Response(JSON.stringify({ success: true, invoices }), { status: 200 })
  }

  if (!body.invoiceNumber) {
    return new Response(JSON.stringify({ error: 'Invoice number is required' }), { status: 400 })
  }
  const invoice = await updateUserInvoice(session.user.email, body.invoiceNumber, body.changes || {})
  if (!invoice) {
    return new Response(JSON.stringify({ error: 'Invoice not found' }), { status: 404 })
  }
  await syncRemainingInvoices(session.user.email, session.accessToken)
  return new Response(JSON.stringify({ success: true, invoice }), { status: 200 })
}

export async function DELETE(req: Request) {
  const session = await auth()
  if (!session?.user?.email) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 })
  }

  const body = await req.json().catch(() => ({}))
  let removed = false
  if (body.action === 'delete-client') {
    if (!body.clientName) {
      return new Response(JSON.stringify({ error: 'Client name is required' }), { status: 400 })
    }
    removed = await deleteClient(session.user.email, body.clientName)
  } else {
    if (!body.invoiceNumber) {
      return new Response(JSON.stringify({ error: 'Invoice number is required' }), { status: 400 })
    }
    removed = await deleteUserInvoice(session.user.email, body.invoiceNumber)
  }

  if (!removed) {
    return new Response(JSON.stringify({ error: 'Record not found' }), { status: 404 })
  }
  await syncRemainingInvoices(session.user.email, session.accessToken)
  return new Response(JSON.stringify({ success: true }), { status: 200 })
}
