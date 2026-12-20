import 'server-only'
import { google } from 'googleapis'

const TEMPLATE_SHEET_ID = process.env.GOOGLE_SHEETS_TEMPLATE_ID || '1k5xzl4of1rFWsJ7WXG5U7xhCEsWKwqSGI6o-vVwD33U'

function getOAuthClient(accessToken: string) {
  const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET
  )
  oauth2Client.setCredentials({ access_token: accessToken })
  return oauth2Client
}

export async function copyTemplateSheet(
  accessToken: string,
  title: string
): Promise<string> {
  if (accessToken.startsWith('mock_') || !process.env.GOOGLE_CLIENT_ID) {
    console.log(`[LOCAL DEV] Mock copyTemplateSheet created sheet for: ${title}`)
    return `mock_sheet_${Date.now()}`
  }

  const auth = getOAuthClient(accessToken)
  const drive = google.drive({ version: 'v3', auth })

  const response = await drive.files.copy({
    fileId: TEMPLATE_SHEET_ID,
    requestBody: { name: title },
  })

  return response.data.id!
}

export async function appendInvoiceRow(
  accessToken: string,
  sheetId: string,
  rowData: Record<string, unknown>
): Promise<void> {
  if (accessToken.startsWith('mock_') || !process.env.GOOGLE_CLIENT_ID) {
    console.log(`[LOCAL DEV] Mock appendInvoiceRow to sheet ${sheetId}:`, rowData.invoice_number)
    return
  }

  const auth = getOAuthClient(accessToken)
  const sheets = google.sheets({ version: 'v4', auth })

  const values = [
    [
      rowData.invoice_number,
      rowData.date,
      rowData.client_name,
      rowData.client_gstin,
      rowData.description,
      rowData.amount,
      rowData.gst_rate,
      rowData.cgst,
      rowData.sgst,
      rowData.igst,
      rowData.total,
      rowData.place_of_supply,
    ],
  ]

  await sheets.spreadsheets.values.append({
    spreadsheetId: sheetId,
    range: 'INVOICE_GEN!A2',
    valueInputOption: 'USER_ENTERED',
    requestBody: { values },
  })
}

export async function appendInvoiceRows(
  accessToken: string,
  sheetId: string,
  rows: Record<string, unknown>[]
): Promise<{ count: number; sheetId: string }> {
  if (accessToken.startsWith('mock_') || !process.env.GOOGLE_CLIENT_ID) {
    console.log(`[LOCAL DEV] Mock appendInvoiceRows (${rows.length} rows) to sheet ${sheetId}`)
    return { count: rows.length, sheetId }
  }

  const auth = getOAuthClient(accessToken)
  const sheets = google.sheets({ version: 'v4', auth })

  const values = rows.map((rowData) => [
    rowData.invoice_number,
    rowData.date,
    rowData.client_name,
    rowData.client_gstin || '',
    rowData.description,
    rowData.amount,
    rowData.gst_rate,
    rowData.cgst,
    rowData.sgst,
    rowData.igst,
    rowData.total,
    rowData.place_of_supply,
  ])

  try {
    await sheets.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range: 'INVOICE_LOG!A2',
      valueInputOption: 'USER_ENTERED',
      requestBody: { values },
    })
  } catch {
    await sheets.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range: 'INVOICE_GEN!A2',
      valueInputOption: 'USER_ENTERED',
      requestBody: { values },
    })
  }

  return { count: rows.length, sheetId }
}

export async function replaceInvoiceRows(
  accessToken: string,
  sheetId: string,
  rows: Record<string, unknown>[]
): Promise<{ count: number; sheetId: string }> {
  if (accessToken.startsWith('mock_') || !process.env.GOOGLE_CLIENT_ID) {
    console.log(`[LOCAL DEV] Mock replaceInvoiceRows (${rows.length} rows) in sheet ${sheetId}`)
    return { count: rows.length, sheetId }
  }

  const auth = getOAuthClient(accessToken)
  const sheets = google.sheets({ version: 'v4', auth })
  const values = [
    ['Invoice #', 'Date', 'Client', 'GSTIN', 'Description', 'Amount', 'GST Rate', 'CGST', 'SGST', 'IGST', 'Total', 'Place of Supply'],
    ...rows.map((row) => [
      row.invoice_number,
      row.date,
      row.client_name,
      row.client_gstin || '',
      row.description || '',
      row.amount,
      row.gst_rate,
      row.cgst,
      row.sgst,
      row.igst,
      row.total,
      row.place_of_supply,
    ]),
  ]

  for (const range of ['INVOICE_LOG!A1:L1000', 'INVOICE_GEN!A1:L1000']) {
    try {
      await sheets.spreadsheets.values.clear({ spreadsheetId: sheetId, range })
      await sheets.spreadsheets.values.update({
        spreadsheetId: sheetId,
        range,
        valueInputOption: 'USER_ENTERED',
        requestBody: { values },
      })
      break
    } catch {
      continue
    }
  }

  return { count: rows.length, sheetId }
}

export async function getDashboardData(
  accessToken: string,
  sheetId: string
): Promise<unknown[][]> {
  if (accessToken.startsWith('mock_') || !process.env.GOOGLE_CLIENT_ID) {
    return [
      ['Date', 'Invoice #', 'Client', 'Total'],
      ['2026-10-21', 'INV-001', 'Test Client Ltd', '15,000'],
    ]
  }

  const auth = getOAuthClient(accessToken)
  const sheets = google.sheets({ version: 'v4', auth })

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: sheetId,
    range: 'DASHBOARD!A1:Z100',
  })

  return response.data.values || []
}
