import { beforeEach, describe, it, expect } from 'vitest'
import { pathToFileURL } from 'node:url'
import { execSync } from 'child_process'
import * as fs from 'fs-extra'
import { glob } from 'glob'

beforeEach(() => {
  fs.emptyDirSync('tests/__data__/output')
})

describe('db:export', () => {
  const ENV_VAR =
    'cross-env DATA_DIR=tests/__data__/input/locales/update/data LOCALES_DIR=tests/__data__/output/locales'

  it('can update english locales based on csv', () => {
    const cmd = `${ENV_VAR} npm run locales:update`
    const stdout = execSync(cmd, { encoding: 'utf8' })
    if (process.env.DEBUG === 'true') console.log(cmd, stdout)

    const files = glob.sync('tests/__data__/expected/locales/update/locales/**/*.json').map(filepath => {
      const fileUrl = pathToFileURL(filepath).toString()
      const pathToRemove = pathToFileURL('tests/__data__/expected/locales/update/locales/').toString()

      return fileUrl.replace(pathToRemove, '')
    })

    files.forEach(filepath => {
      expect(content(`tests/__data__/output/locales/${filepath}`), filepath).toBe(
        content(`tests/__data__/expected/locales/update/locales/${filepath}`)
      )
    })
  })
})

function content(filepath: string) {
  return fs.readFileSync(pathToFileURL(filepath), {
    encoding: 'utf8'
  })
}
