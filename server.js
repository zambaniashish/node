import http from 'http'
const PORT = 8000;

const server = http.createServer((req,res)=>{
    // res.write('Hello World')
    // res.setHeader('Content-Type', 'text/html')
    // res.statusCode = 404

    res.writeHead(200, {'Content-Type' : 'application/json'})
    res.end(JSON.stringify({message:"server ok"}))

})

server.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`)
})