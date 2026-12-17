import { Storage, File } from '@freearhey/storage-js'
import { DATA_DIR, LOCALES_DIR, API_DIR } from '../../constants'
import { CSVRow } from '../../types/utils'
import { parseCSV } from '../../core'

async function main() {
  const dataStorage = new Storage(DATA_DIR)
  const localesStorage = new Storage(LOCALES_DIR)
  const apiStorage = new Storage(API_DIR)

  const languagesByCode = new Map<string, string>()

  const dataFiles = await dataStorage.list('*.csv')
  for (const filepath of dataFiles) {
    const file = new File(filepath)
    const filename = file.name()
    const data = await dataStorage.load(file.basename())
    const parsed = await parseCSV(data)
    const items = parsed.map((row: CSVRow) => row.data)

    if (filename === 'languages') {
      for (const item of items.all()) {
        languagesByCode.set(item.code, item.name)
      }
    }

    await apiStorage.save(`${filename}.json`, items.toJSON())
  }

  const namespacesByLocale = new Map<string, string[]>()

  const localesFiles = await localesStorage.list('**/*.json')
  for (const filepath of localesFiles) {
    const file = new File(filepath)
    const filename = file.name()
    const dir = file.dirname()
    const content = await localesStorage.load(filepath)
    const parsed = JSON.parse(content) as Record<string, string>

    const resources: Record<string, string> = {}
    for (const [key, value] of Object.entries(parsed)) {
      if (value) {
        resources[key] = value
      }
    }

    if (Object.keys(resources).length > 0) {
      await apiStorage.save(`locales/${dir}/${filename}.json`, JSON.stringify(resources))

      const namespaces = namespacesByLocale.get(dir) || []
      namespaces.push(filename)
      namespacesByLocale.set(dir, namespaces)
    }
  }

  const locales = Array.from(namespacesByLocale.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([code, namespaces]) => ({
      code,
      name: languagesByCode.get(code) || null,
      namespaces: namespaces.sort(),
    }))

  await apiStorage.save('locales.json', JSON.stringify(locales))
}

main()
