// reference:
// https://github.com/yoshiko2/Movie_Data_Capture/blob/4b58a245926eca37a8791059f3874980ad22a67e/scrapinglib/javdb.py#L83

// 1. search the code in javdb
// 2. analyze the result, get detail page url
// 3. visit the detail page, get the info
import { request } from '../request.js'

export const query = async (code) => {
  try {
    const url = `https://javdb.com/search?q=${code}&f=all'`
    console.log('[query] url:', url)
    const result = await request(url)
    console.log('result', result.data)
    return result
  } catch(error) {
    console.error(error.message)
  }
}