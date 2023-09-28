import { query } from './javdb.js'

/**
 * query single code info
 * @param {string} code
 */
export const querySingle = (code, way) => {
  switch (way) {
    case 'javdb':
      return query(code)
    default:
      return query(code)
  }
}

/**
 * batch query code filelist
 * @param {import('../traverse.js').ScrapeTarget} fileList
 */
export const batchQuery = (fileList, way = 'javdb') => {
  const result = fileList.map(file => {
    const { code } = file
    return querySingle(code, way)
  })
  return result
}
