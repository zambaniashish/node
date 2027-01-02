import path from 'path'
import url from 'url'

const filePath = './dir1/dir2/test.txt'

//basename() - last part of a path
console.log(path.basename(filePath))

//dirname() - directory ame
console.log(path.dirname(filePath))

// extname() - extension name
console.log(path.extname(filePath))

//parse() - all of the above in object
console.log(path.parse(filePath))

const __filename = url.fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

console.log(__filename,__dirname)

//join
const filePath2 = path.join(__dirname,'dir1','dir2','test.txt')
console.log(filePath2)

//join
const filePath3 = path.resolve(__dirname,'dir1','dir2','test.txt')
console.log(filePath3)