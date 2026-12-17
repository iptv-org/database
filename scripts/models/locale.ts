import { Validator, ValidatorError } from '../types/validator'
import { Collection, Dictionary } from '@freearhey/core'
import { CSVRow } from '../types/utils'
import { Language } from './language'
import * as sdk from '@iptv-org/sdk'
import { Country } from './country'
import { data } from '../core/db'
import Joi from 'joi'

export class Locale extends sdk.Models.Locale implements Validator {
  line: number = -1

  static fromRow(row: CSVRow): Locale {
    const requiredColumns = ['code', 'name', 'language', 'country', 'script', 'namespaces']
    requiredColumns.forEach(col => {
      if (!row.data[col])
        throw new Error(`[locales.csv] Line ${row.line} is missing the required "${col}" column`)
    })

    const locale = new Locale({
      code: row.data.code?.toString() || '',
      name: row.data.name?.toString() || '',
      language: row.data.language?.toString() || '',
      country: row.data.country?.toString() || '',
      script: row.data.script?.toString() || '',
      namespaces: Array.isArray(row.data.namespaces) ? row.data.namespaces : []
    })

    locale.line = row.line

    return locale
  }

  hasValidLanguageCode(languagesKeyByCode: Dictionary<Language>): boolean {
    if (!this.language) return false
    return languagesKeyByCode.has(this.language)
  }

  hasValidCountryCode(countriesKeyByCode: Dictionary<Country>): boolean {
    if (!this.country) return true
    return countriesKeyByCode.has(this.country)
  }

  getSchema() {
    return Joi.object({
      code: Joi.string()
        .regex(/^[a-z]{2,3}(-[A-Z][a-z]{3})?(-([A-Z]{2}|\d{3}))?(-([a-z0-9]{5,8}|\d[a-z0-9]{3}))*$/)
        .required(),
      name: Joi.string()
        .regex(/^[\sA-Za-z\u00C0-\u024F().,'-]+$/)
        .required(),
      language: Joi.string()
        .regex(/^[a-z]{3}$/)
        .required(),
      country: Joi.string()
        .regex(/^[A-Z]{2}$/)
        .allow(null)
        .required(),
      script: Joi.string()
        .regex(/^[A-Z][a-z]{3}$/)
        .allow(null)
        .required()
    })
  }

  toCSVRecord(): Record<string, string | string[] | boolean> {
    return this.toObject() as Record<string, string | string[] | boolean>
  }

  validate(): Collection<ValidatorError> {
    const { countriesKeyByCode, languagesKeyByCode } = data

    const errors = new Collection<ValidatorError>()

    const joiResults = this.getSchema().validate(this.toObject(), { abortEarly: false })
    if (joiResults.error) {
      joiResults.error.details.forEach((detail: { message: string }) => {
        errors.add({ line: this.line, message: `${this.code}: ${detail.message}` })
      })
    }

    if (!this.hasValidLanguageCode(languagesKeyByCode)) {
      errors.add({
        line: this.line,
        message: `"${this.code}" has the wrong language code "${this.language}"`
      })
    }

    if (!this.hasValidCountryCode(countriesKeyByCode)) {
      errors.add({
        line: this.line,
        message: `"${this.code}" has the wrong country code "${this.country}"`
      })
    }

    return errors
  }
}
