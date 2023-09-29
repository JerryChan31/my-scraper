import * as cheerio from 'cheerio'

/**
 * parse search page rawHTML, returning detail page url.
 * @param {string} rawHTML 
 */
export const parseSearchPageHTML = (rawHTML) => {
  console.log('Cheerio parsing.')
  const $ = cheerio.load(rawHTML)
  const anchorEle = $('a.box').has('.video-title strong').text('SSNI-497')
  // console.log('Cheerio strong:', anchorEle)
  console.log('Cheerio strong:', anchorEle)
}