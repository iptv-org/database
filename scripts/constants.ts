export const OWNER = 'iptv-org'
export const REPO = 'database'
export const DATA_DIR = process.env.DATA_DIR || './data'
export const LOCALES_DIR = process.env.LOCALES_DIR || './locales'
export const API_DIR = process.env.API_DIR || './.api'
export const TESTING = process.env.NODE_ENV === 'test' ? true : false
export const LOGS_DIR = process.env.LOGS_DIR || './temp/logs'
