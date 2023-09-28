import puppeteer from 'puppeteer';
import { query } from './javdb.js'

/**
 * query single code info
 * @param {string} code
 */
export const querySingle = (page, code, way) => {
  switch (way) {
    case 'javdb':
      return query(page, code)
    default:
      return query(page, code)
  }
}

/**
 * batch query code filelist
 * @param {import('../traverse.js').ScrapeTarget} fileList
 */
export const batchQuery = async (fileList, way = 'javdb') => {
  const result = []
  console.log('[query] starting puppeteer...')
  const browser = await puppeteer.launch({
    headless: 'new',
  });
  const page = await browser.newPage();
  for (const file of fileList) {
    const { code } = file
    const rawHTML = await querySingle(page, code, way)
    result.push(rawHTML)
  }
  browser.close()
  return result
}
