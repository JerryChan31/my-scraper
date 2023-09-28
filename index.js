// main flow:
// 1. traverse directory, get file list.
// 2. analyze filename, get movie code.
// 3. use the code to visit database website
// 4. analyze the website, get the movie info
// 5. save the info, download image .etc;
// 6. write info into .nfo files.
// 7. tidy up files.

import { traverseMain } from './traverse.js'
import { batchQuery } from './query/index.js'

// 1. traverse directory, get file list.
// 2. analyze filename, get movie code.
const fileList = await traverseMain()
const result = await batchQuery(fileList)
