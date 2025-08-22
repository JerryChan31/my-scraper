import * as cheerio from 'cheerio'

/**
 * parse search page rawHTML, returning detail page url.
 * @param {string} rawHTML 
 */
export const parseSearchPageHTML = (rawHTML, target) => {
  console.log('Cheerio parsing.')
  const $ = cheerio.load(rawHTML)
  const anchorEle = $('a.box').has('.video-title strong').text(target)
  return anchorEle.attr('href')
}