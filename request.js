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
        // 'Referer': 'https://javdb.com/'
    },
    timeout: 5000
  })
}