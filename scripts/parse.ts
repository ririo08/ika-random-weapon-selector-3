import Papa from 'papaparse'

interface WeaponRow {
  Category: string
  Name: string
  FileName: string
}

const CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vTi3UrRpq4eBER9bN_AkXZwevBVlmwol05CJj8j3pRNGEci1UEfG3CYSmrjpP63sSV0LfrehqwyWmgq/pub?gid=0&single=true&output=csv'

const parseCSV = async (): Promise<void> => {
  const response = await fetch(CSV_URL)
  if (!response.ok) {
    throw new Error(`Failed to fetch CSV: ${response.status} ${response.statusText}`)
  }

  const csvData = await response.text()
  const parsed = Papa.parse<WeaponRow>(csvData, {
    delimiter: ',',
    header: true,
    skipEmptyLines: true,
  })

  if (parsed.errors.length > 0) {
    const firstError = parsed.errors[0]
    throw new Error(`CSV parse error: ${firstError.message}`)
  }

  const rows = parsed.data.filter(
    (row) => row.Category && row.Name && row.FileName
  )

  await Bun.write('weapon.json', `${JSON.stringify(rows)}\n`)
}

await parseCSV()