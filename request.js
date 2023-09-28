import axios from 'axios'

/**
 * request with universal config
 * @param {import { AxiosRequestConfig } from "axios"; } config 
 */
export const request = (config) => {
  return axios({
    ...config,
    headers: {
      ...config.headers,
      'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 13_2_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.0.3 Mobile/15E148 Safari/604.1',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'Accept-Encoding': 'gzip, deflate, br',
        'Accept-Language': 'zh-HK,zh-CN;q=0.9,zh;q=0.8,en-US;q=0.7,en;q=0.6',
        'Cache-Control': 'max-age=0',
        // 'Referer': 'https://javdb.com/'
    },
    timeout: 5000
  })
}