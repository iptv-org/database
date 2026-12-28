import { describe, expect, it } from 'vitest'
import { Channel, City, Feed, Logo } from '../../scripts/models'

describe('model validation schemas', () => {
  it.each([
    () => Channel.prototype.getSchema(),
    () => City.prototype.getSchema(),
    () => Feed.prototype.getSchema(),
    () => Logo.prototype.getSchema()
  ])('reuses the model schema', getSchema => {
    expect(getSchema()).toBe(getSchema())
  })

  it('rejects channel alt_names that duplicate the channel name', () => {
    const schema = Channel.prototype.getSchema()
    const base = {
      id: 'TestTV.us',
      name: 'Test TV',
      alt_names: ['Test TV'],
      network: null,
      owners: [],
      country: 'US',
      categories: [],
      is_nsfw: false,
      launched: null,
      closed: null,
      replaced_by: null,
      website: null
    }

    expect(schema.validate(base).error).toBeDefined()
    expect(schema.validate({ ...base, alt_names: ['TTV'] }).error).toBeUndefined()
  })

  it('rejects feed alt_names that duplicate the feed name', () => {
    const schema = Feed.prototype.getSchema()
    const base = {
      channel: 'TestTV.us',
      id: 'HD',
      name: 'HD',
      alt_names: ['HD'],
      is_main: true,
      broadcast_area: ['c/US'],
      timezones: ['America/New_York'],
      languages: ['eng'],
      format: '1080i'
    }

    expect(schema.validate(base).error).toBeDefined()
    expect(schema.validate({ ...base, alt_names: ['High Definition'] }).error).toBeUndefined()
  })

  it('rejects channel alt_names with edge spaces or case-insensitive duplicates', () => {
    const schema = Channel.prototype.getSchema()
    const base = {
      id: 'TestTV.us',
      name: 'Test TV',
      alt_names: ['TTV'],
      network: null,
      owners: [],
      country: 'US',
      categories: [],
      is_nsfw: false,
      launched: null,
      closed: null,
      replaced_by: null,
      website: null
    }

    expect(schema.validate({ ...base, alt_names: [' TTV'] }).error).toBeDefined()
    expect(schema.validate({ ...base, alt_names: ['TTV '] }).error).toBeDefined()
    expect(schema.validate({ ...base, alt_names: ['Fox', 'FOX'] }).error).toBeDefined()
    expect(schema.validate({ ...base, alt_names: ['Z'] }).error).toBeUndefined()
    expect(schema.validate({ ...base, alt_names: ['TTV', 'Test Television'] }).error).toBeUndefined()
  })

  it('rejects feed alt_names with edge spaces or case-insensitive duplicates', () => {
    const schema = Feed.prototype.getSchema()
    const base = {
      channel: 'TestTV.us',
      id: 'HD',
      name: 'HD',
      alt_names: ['High Definition'],
      is_main: true,
      broadcast_area: ['c/US'],
      timezones: ['America/New_York'],
      languages: ['eng'],
      format: '1080i'
    }

    expect(schema.validate({ ...base, alt_names: [' High Definition'] }).error).toBeDefined()
    expect(schema.validate({ ...base, alt_names: ['High Definition '] }).error).toBeDefined()
    expect(schema.validate({ ...base, alt_names: ['East', 'EAST'] }).error).toBeDefined()
    expect(schema.validate({ ...base, alt_names: ['Z'] }).error).toBeUndefined()
    expect(schema.validate({ ...base, alt_names: ['High Definition', 'HDTV'] }).error).toBeUndefined()
  })
})
