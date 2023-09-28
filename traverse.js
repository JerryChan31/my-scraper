import { Dirent } from 'fs'
import { readdir } from 'fs/promises'
import { resolve } from 'path'

const defaultDir = resolve(process.cwd(), 'testcase')
// const defaultDir = process.cwd()
const extension = ['.mp4']



/**
 * traverse the directory, get file list with type and name, extension
 * @param {string} dir directory need to traverse
 */
export async function traverse(dir = defaultDir) {
  console.log('[traverse] currentDir:', defaultDir)
  const fileList = await readdir(defaultDir, { recursive: true, withFileTypes: true }) 
  return fileList
}


/**
 * filter traverse result, only keep the files with specific extension
 * @param {Dirent[]} fileList 
 * @param {string} extension with dot, like '.mp4' 
 * @returns 
 */
export async function filterFiles(fileList, extension) {
  const filteredFileList = fileList.filter(file => {
    if (file.isFile()) {
      const currentFileExtension = file.name.slice(file.name.lastIndexOf('.'))
      return extension.includes(currentFileExtension)
    }
  })
  return filteredFileList
}

/**
 * target file info for scraping
 * @typedef {Object} ScrapeTarget
 * @property {string} extension
 * @property {string} parentDir
 * @property {string} fullPath
 * @property {string} filename
 * @property {string} code
 */

/**
 * format file from Dirent to ScrapeTarget
 * @param {Dirent} file 
 * @returns {ScrapeTarget}
 */
export const formatFiles = (file) => {
  const extension = file.name.slice(file.name.lastIndexOf('.'))
  const parentDir = file.path
  const fullPath = resolve(defaultDir, parentDir, file.name)
  const filename = file.name.slice(file.name.lastIndexOf('/') + 1)
  const code = filename.slice(0, filename.lastIndexOf('.')) // TODO
  return { extension, parentDir, fullPath, filename, code }
}

/**
 * main function of traverse
 * @returns 
 */
export const traverseMain = async () => {

  const fileList = await traverse()

  const filteredFileList = await filterFiles(fileList, extension)
  // console.log(`[traverse] found ${(await filteredFileList).length} files,`, filteredFileList)

  const formattedFileList = filteredFileList.map(formatFiles)
  // console.log(`[traverse] formatted`, formattedFileList)
  return formattedFileList
}