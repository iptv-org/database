import { Dictionary, Collection } from '@freearhey/core'
import {
  BlocklistRecord,
  Category,
  Channel,
  City,
  Country,
  Feed,
  Language,
  Locale,
  Logo,
  Region,
  Subdivision,
  Timezone
} from '../models'

type Location = {
  code: string
  name: string
  type: 'region' | 'country' | 'subdivision' | 'city'
}

export type DatabaseData = {
  feeds: Collection<Feed>
  feedsGroupedByChannelId: Dictionary<Feed[]>
  feedsKeyByStreamId: Dictionary<Feed>
  channels: Collection<Channel>
  categories: Collection<Category>
  countries: Collection<Country>
  languages: Collection<Language>
  locales: Collection<Locale>
  blocklistRecords: Collection<BlocklistRecord>
  timezones: Collection<Timezone>
  regions: Collection<Region>
  subdivisions: Collection<Subdivision>
  cities: Collection<City>
  citiesKeyByWikidataId: Dictionary<City>
  citiesKeyByCode: Dictionary<City>
  channelsKeyById: Dictionary<Channel>
  channelsKeyByIdLowerCase: Dictionary<Channel>
  countriesKeyByCode: Dictionary<Country>
  subdivisionsKeyByCode: Dictionary<Subdivision>
  categoriesKeyById: Dictionary<Category>
  regionsKeyByCode: Dictionary<Region>
  timezonesKeyById: Dictionary<Timezone>
  languagesKeyByCode: Dictionary<Language>
  localesKeyByCode: Dictionary<Locale>
  locationsKeyByCode: Dictionary<Location>
  logosGroupedByUrl: Dictionary<Logo[]>
  blocklistRecordsGroupedByChannelId: Dictionary<BlocklistRecord[]>
  logos: Collection<Logo>
}
