import crypto from 'crypto'
import { buffer } from 'stream/consumers'

//createHash()
const hash = crypto.createHash('sha256')
hash.update('pass')
console.log(hash.digest('hex'))

crypto.randomBytes(16,(err,buf)=>{
    if (err) throw err
    console.log(buf.toString('hex'))
})

//encrpt and decrypt was there did not wirte me