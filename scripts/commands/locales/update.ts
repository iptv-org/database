import { Storage } from '@freearhey/storage-js'
import { DATA_DIR, LOCALES_DIR } from '../../constants'
import { parseCSV } from '../../core'

const DEFAULT_LOCALE = 'en'
const TRANSLATABLE_TABLES: Record<string, { primaryKey: string; fields: string[] }> = {
  channels: { primaryKey: 'id', fields: ['name', 'alt_names', 'network', 'owners'] },
  feeds: { primaryKey: 'id', fields: ['name'] },
  categories: { primaryKey: 'id', fields: ['name', 'description'] },
  cities: { primaryKey: 'code', fields: ['name'] },
  countries: { primaryKey: 'code', fields: ['name'] },
  languages: { primaryKey: 'code', fields: ['name'] },
  locales: { primaryKey: 'code', fields: ['name'] },
  regions: { primaryKey: 'code', fields: ['name'] },
  subdivisions: { primaryKey: 'code', fields: ['name'] }
}

async function main() {
  const dataStorage = new Storage(DATA_DIR)
  const localesStorage = new Storage(LOCALES_DIR)

  for (const [table, config] of Object.entries(TRANSLATABLE_TABLES)) {
    const csvContent = await dataStorage.load(`${table}.csv`)
    const parsed = await parseCSV(csvContent)

    const resources: Record<string, string> = {}

    for (const row of parsed.all()) {
      const data = row.data as Record<string, string>
      const key = data[config.primaryKey]
      if (!key) continue

      for (const field of config.fields) {
        const value = data[field]
        if (!value) continue

        resources[`${key}/${field}`] = value
      }
    }

    await localesStorage.save(`${DEFAULT_LOCALE}/${table}.json`, JSON.stringify(resources, null, 2))
  }
}

main()
