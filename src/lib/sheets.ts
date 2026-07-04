import 'server-only'

import { google } from 'googleapis'

function getAuthClient() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL
  const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n')

  if (!email || !key) {
    throw new Error('Missing Google service account credentials in environment variables')
  }

  return new google.auth.JWT({
    email,
    key,
    scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
  })
}

export async function fetchSheetValues(): Promise<string[][]> {
  const sheets = google.sheets({ version: 'v4', auth: getAuthClient() })

  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.GOOGLE_SHEET_ID,
    range: `'영업 대시보드'!A1:J`,
  })

  return res.data.values ?? []
}
