import url from 'url'

const urlString = 'https://www.google.com/search?q=hello+world'

//URL object - url string to object
const urlObj = new URL(urlString)
console.log(urlObj)

//format() - url obj to string
console.log(url.format(urlObj))

//import.meta.url - file url
console.log(import.meta.url)

//fileURLToPath()
console.log(url.fileURLToPath(import.meta.url))

// search params object
const params = new URLSearchParams(urlObj.search)
params.append('limit','5')
console.log(params.get('q'))
params.delete('limit')
console.log(params)