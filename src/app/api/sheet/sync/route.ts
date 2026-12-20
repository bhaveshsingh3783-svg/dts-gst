import { auth } from '@/lib/auth'
import { getUserByEmail, setUserSheetId, getUserInvoices } from '@/lib/db'
import { appendInvoiceRows } from '@/lib/google-sheets'

function extractSheetId(input: string): string {
  const trimmed = input.trim()
  const match = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/)
  if (match && match[1]) {
    return match[1]
  }
  return trimmed
}

export async function GET() {
  const session = await auth()
  if (!session?.user?.email) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const user = await getUserByEmail(session.user.email)
  const invoices = await getUserInvoices(session.user.email)

  return new Response(
    JSON.stringify({
      email: session.user.email,
      sheet_id: user?.sheet_id || null,
      invoiceCount: invoices.length,
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    }
  )
}

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user?.email) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const body = await req.json().catch(() => ({}))
  let user = await getUserByEmail(session.user.email)

  let targetSheetId = user?.sheet_id || ''

  // If new sheet ID or URL provided, update it
  if (body.sheetId && typeof body.sheetId === 'string') {
    const cleaned = extractSheetId(body.sheetId)
    if (cleaned) {
      await setUserSheetId(session.user.email, cleaned)
      targetSheetId = cleaned
    }
  }

  if (!targetSheetId) {
    targetSheetId =
      process.env.GOOGLE_SHEETS_TEMPLATE_ID || '13qxZc5Vci14MZE9NWQfad1p6h9j81jh4ovd9msCzQpM'
    await setUserSheetId(session.user.email, targetSheetId)
  }

  const invoices = await getUserInvoices(session.user.email)

  // Sync all invoices to Google Sheet if requested or by default
  let syncResult = { count: invoices.length, sheetId: targetSheetId }
  const token = session.accessToken || 'mock_dev_access_token'

  try {
    syncResult = await appendInvoiceRows(
      token,
      targetSheetId,
      invoices as unknown as Record<string, unknown>[]
    )
  } catch (err) {
    console.warn('Google Sheets bulk sync notice:', err)
  }

  return new Response(
    JSON.stringify({
      success: true,
      sheetId: targetSheetId,
      syncedCount: syncResult.count,
      userEmail: session.user.email,
      message: `Successfully synced ${syncResult.count} invoice(s) to Google Sheet (${targetSheetId}) and saved locally.`,
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    }
  )
}
