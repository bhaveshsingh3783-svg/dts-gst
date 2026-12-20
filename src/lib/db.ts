import 'server-only'
import fs from 'fs'
import path from 'path'

const SUPABASE_URL = process.env.SUPABASE_URL
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY

export interface UserRecord {
  id: string
  email: string
  name: string | null
  google_id: string
  has_paid: boolean
  license_key: string | null
  sheet_id: string | null
  created_at: string
}

export interface InvoiceRecord {
  id: string
  user_email: string
  invoice_number: string
  date: string
  client_name: string
  client_email?: string
  client_gstin?: string
  description: string
  amount: number
  gst_rate: number
  cgst: number
  sgst: number
  igst: number
  total: number
  place_of_supply: string
  status: 'Paid' | 'Pending' | 'Draft'
  created_at: string
}

interface LocalDbStructure {
  users: Record<string, UserRecord>
  invoices: Record<string, InvoiceRecord[]>
}

const LOCAL_DB_PATH = path.join(process.cwd(), '.dev-db.json')

function getLocalDb(): LocalDbStructure {
  try {
    if (fs.existsSync(LOCAL_DB_PATH)) {
      const raw = JSON.parse(fs.readFileSync(LOCAL_DB_PATH, 'utf-8'))
      // Handle legacy user-only root dictionary
      if (raw && !raw.users && !raw.invoices) {
        return {
          users: raw,
          invoices: {},
        }
      }
      return {
        users: raw.users || {},
        invoices: raw.invoices || {},
      }
    }
  } catch (e) {
    console.error('Error reading local db:', e)
  }
  return { users: {}, invoices: {} }
}

function saveLocalDb(data: LocalDbStructure) {
  try {
    fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(data, null, 2), 'utf-8')
  } catch (e) {
    console.error('Error saving local db:', e)
  }
}

async function supabaseFetch(path: string, options?: RequestInit) {
  if (!SUPABASE_URL || !SERVICE_KEY) {
    throw new Error('Supabase credentials not configured in environment')
  }
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: SERVICE_KEY,
      Authorization: `Bearer ${SERVICE_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
      ...options?.headers,
    },
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`Supabase error: ${res.status} ${text}`)
  }
  return res.json()
}

export async function getUserByEmail(email: string): Promise<UserRecord | null> {
  const normEmail = email.toLowerCase().trim()
  if (!SUPABASE_URL || !SERVICE_KEY) {
    const db = getLocalDb()
    const existing = db.users[normEmail]
    if (existing?.has_paid) return existing

    const complimentaryEmail = process.env.PREMIUM_ACCOUNT_EMAIL?.trim().toLowerCase()
    if (complimentaryEmail && normEmail === complimentaryEmail) {
      return {
        id: existing?.id || `premium-${normEmail}`,
        email: normEmail,
        name: existing?.name || 'Bhavesh Singh',
        google_id: existing?.google_id || 'premium-login',
        has_paid: true,
        license_key: existing?.license_key || 'LIC-COMP-VEYO-2026',
        sheet_id:
          existing?.sheet_id ||
          process.env.GOOGLE_SHEETS_TEMPLATE_ID ||
          '13qxZc5Vci14MZE9NWQfad1p6h9j81jh4ovd9msCzQpM',
        created_at: existing?.created_at || new Date().toISOString(),
      }
    }

    return existing || null
  }
  const data = await supabaseFetch(`users?email=eq.${encodeURIComponent(normEmail)}&limit=1`)
  return Array.isArray(data) && data.length > 0 ? data[0] : null
}

export async function getUserById(id: string): Promise<UserRecord | null> {
  if (!SUPABASE_URL || !SERVICE_KEY) {
    const db = getLocalDb()
    return Object.values(db.users).find((u) => u.id === id) || null
  }
  const data = await supabaseFetch(`users?id=eq.${encodeURIComponent(id)}&limit=1`)
  return Array.isArray(data) && data.length > 0 ? data[0] : null
}

export async function upsertUser(user: {
  email: string
  name?: string | null
  google_id: string
}): Promise<UserRecord> {
  const normEmail = user.email.toLowerCase().trim()
  if (!SUPABASE_URL || !SERVICE_KEY) {
    const db = getLocalDb()
    const existing = db.users[normEmail]
    if (existing) {
      if (user.name) existing.name = user.name
      db.users[normEmail] = existing
      saveLocalDb(db)
      return existing
    }
    const defaultSheetId =
      process.env.GOOGLE_SHEETS_TEMPLATE_ID || '13qxZc5Vci14MZE9NWQfad1p6h9j81jh4ovd9msCzQpM'
    const newUser: UserRecord = {
      id: `local-${Date.now()}`,
      email: normEmail,
      name: user.name ?? null,
      google_id: user.google_id,
      has_paid: false,
      license_key: null,
      sheet_id: defaultSheetId,
      created_at: new Date().toISOString(),
    }
    db.users[normEmail] = newUser
    saveLocalDb(db)
    return newUser
  }

  const existing = await getUserByEmail(normEmail)
  if (existing) {
    const data = await supabaseFetch(`users?id=eq.${existing.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ name: user.name ?? existing.name }),
    })
    return Array.isArray(data) ? data[0] : existing
  }
  const defaultSheetId =
    process.env.GOOGLE_SHEETS_TEMPLATE_ID || '13qxZc5Vci14MZE9NWQfad1p6h9j81jh4ovd9msCzQpM'
  const data = await supabaseFetch('users', {
    method: 'POST',
    body: JSON.stringify({
      email: normEmail,
      name: user.name ?? null,
      google_id: user.google_id,
      has_paid: false,
      license_key: null,
      sheet_id: defaultSheetId,
    }),
  })
  return Array.isArray(data) ? data[0] : data
}

export async function grantComplimentaryPremium(
  email: string,
  licenseKey: string
): Promise<void> {
  const normEmail = email.toLowerCase().trim()
  const existing = await getUserByEmail(normEmail)
  if (!existing || existing.has_paid) return

  if (!SUPABASE_URL || !SERVICE_KEY) {
    const db = getLocalDb()
    const user = db.users[normEmail]
    if (user && !user.has_paid) {
      user.has_paid = true
      user.license_key = licenseKey
      db.users[normEmail] = user
      saveLocalDb(db)
    }
    return
  }

  await supabaseFetch(
    `users?id=eq.${encodeURIComponent(existing.id)}&has_paid=eq.false`,
    {
      method: 'PATCH',
      body: JSON.stringify({ has_paid: true, license_key: licenseKey }),
    }
  )
}

export async function setUserSheetId(email: string, sheetId: string): Promise<void> {
  const normEmail = email.toLowerCase().trim()
  if (!SUPABASE_URL || !SERVICE_KEY) {
    const db = getLocalDb()
    if (!db.users[normEmail]) {
      db.users[normEmail] = {
        id: `local-${Date.now()}`,
        email: normEmail,
        name: null,
        google_id: 'local_user',
        has_paid: false,
        license_key: null,
        sheet_id: sheetId,
        created_at: new Date().toISOString(),
      }
    } else {
      db.users[normEmail].sheet_id = sheetId
    }
    saveLocalDb(db)
    return
  }

  await supabaseFetch(`users?email=eq.${encodeURIComponent(normEmail)}`, {
    method: 'PATCH',
    body: JSON.stringify({ sheet_id: sheetId }),
  })
}

export async function getUserInvoices(email: string): Promise<InvoiceRecord[]> {
  const normEmail = email.toLowerCase().trim()
  if (!SUPABASE_URL || !SERVICE_KEY) {
    const db = getLocalDb()
    return db.invoices[normEmail] || []
  }

  try {
    const data = await supabaseFetch(
      `invoices?user_email=eq.${encodeURIComponent(normEmail)}&order=created_at.desc`
    )
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

export async function saveUserInvoice(
  email: string,
  invoice: Omit<InvoiceRecord, 'id' | 'created_at' | 'user_email'>
): Promise<InvoiceRecord> {
  const normEmail = email.toLowerCase().trim()
  const newInvoice: InvoiceRecord = {
    ...invoice,
    id: `inv-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    user_email: normEmail,
    created_at: new Date().toISOString(),
  }

  if (!SUPABASE_URL || !SERVICE_KEY) {
    const db = getLocalDb()
    if (!db.invoices[normEmail]) db.invoices[normEmail] = []
    // Prepend new invoice
    db.invoices[normEmail] = [newInvoice, ...db.invoices[normEmail]]
    saveLocalDb(db)
    return newInvoice
  }

  try {
    const data = await supabaseFetch('invoices', {
      method: 'POST',
      body: JSON.stringify(newInvoice),
    })
    return Array.isArray(data) ? data[0] : newInvoice
  } catch {
    return newInvoice
  }
}

export async function updateUserInvoice(
  email: string,
  invoiceNumber: string,
  changes: Partial<InvoiceRecord>
): Promise<InvoiceRecord | null> {
  const normEmail = email.toLowerCase().trim()
  if (!SUPABASE_URL || !SERVICE_KEY) {
    const db = getLocalDb()
    const invoices = db.invoices[normEmail] || []
    const index = invoices.findIndex((invoice) => invoice.invoice_number === invoiceNumber)
    if (index < 0) return null
    invoices[index] = { ...invoices[index], ...changes, id: invoices[index].id }
    db.invoices[normEmail] = invoices
    saveLocalDb(db)
    return invoices[index]
  }

  await supabaseFetch(
    `invoices?user_email=eq.${encodeURIComponent(normEmail)}&invoice_number=eq.${encodeURIComponent(invoiceNumber)}&limit=1`,
    { method: 'PATCH', body: JSON.stringify(changes) }
  )
  const invoices = await getUserInvoices(normEmail)
  return invoices.find((invoice) => invoice.invoice_number === invoiceNumber) || null
}

export async function deleteUserInvoice(email: string, invoiceNumber: string): Promise<boolean> {
  const normEmail = email.toLowerCase().trim()
  if (!SUPABASE_URL || !SERVICE_KEY) {
    const db = getLocalDb()
    const invoices = db.invoices[normEmail] || []
    const remaining = invoices.filter((invoice) => invoice.invoice_number !== invoiceNumber)
    if (remaining.length === invoices.length) return false
    db.invoices[normEmail] = remaining
    saveLocalDb(db)
    return true
  }

  const before = await getUserInvoices(normEmail)
  await supabaseFetch(
    `invoices?user_email=eq.${encodeURIComponent(normEmail)}&invoice_number=eq.${encodeURIComponent(invoiceNumber)}`,
    { method: 'DELETE' }
  )
  return before.some((invoice) => invoice.invoice_number === invoiceNumber)
}

export async function updateClient(
  email: string,
  oldName: string,
  changes: { name: string; gstin?: string; place?: string }
): Promise<InvoiceRecord[]> {
  const normEmail = email.toLowerCase().trim()
  const oldKey = oldName.trim().toLowerCase()
  if (!SUPABASE_URL || !SERVICE_KEY) {
    const db = getLocalDb()
    const invoices = db.invoices[normEmail] || []
    const updated = invoices.map((invoice) =>
      invoice.client_name.trim().toLowerCase() === oldKey
        ? {
            ...invoice,
            client_name: changes.name.trim(),
            client_gstin: changes.gstin ?? invoice.client_gstin,
            place_of_supply: changes.place ?? invoice.place_of_supply,
            client_email: `${changes.name.toLowerCase().replace(/[^a-z0-9]/g, '')}@client.co`,
          }
        : invoice
    )
    db.invoices[normEmail] = updated
    saveLocalDb(db)
    return updated
  }

  const invoices = await getUserInvoices(normEmail)
  await Promise.all(invoices
    .filter((invoice) => invoice.client_name.trim().toLowerCase() === oldKey)
    .map((invoice) => updateUserInvoice(normEmail, invoice.invoice_number, {
      client_name: changes.name.trim(),
      client_gstin: changes.gstin ?? invoice.client_gstin,
      place_of_supply: changes.place ?? invoice.place_of_supply,
      client_email: `${changes.name.toLowerCase().replace(/[^a-z0-9]/g, '')}@client.co`,
    })))
  return getUserInvoices(normEmail)
}

export async function deleteClient(email: string, clientName: string): Promise<boolean> {
  const normEmail = email.toLowerCase().trim()
  const key = clientName.trim().toLowerCase()
  if (!SUPABASE_URL || !SERVICE_KEY) {
    const db = getLocalDb()
    const invoices = db.invoices[normEmail] || []
    const remaining = invoices.filter((invoice) => invoice.client_name.trim().toLowerCase() !== key)
    if (remaining.length === invoices.length) return false
    db.invoices[normEmail] = remaining
    saveLocalDb(db)
    return true
  }

  const invoices = await getUserInvoices(normEmail)
  const matching = invoices.filter((invoice) => invoice.client_name.trim().toLowerCase() === key)
  await Promise.all(matching.map((invoice) => deleteUserInvoice(normEmail, invoice.invoice_number)))
  return matching.length > 0
}
