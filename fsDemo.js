// import fs from 'fs';

// //readFile() - callback
// fs.readFile('./test.txt','utf8', (err,data)=>{
//     if(err) throw err
//     console.log(data)
// })


// //readFileSync() - synchronous version
// const data = fs.readFileSync('./test.txt','utf8')
// console.log(data)


import fs from 'fs/promises'

//readFile() - Promise .then()
// fs.readFile('./test.txt','utf8')
//     .then((data) => console.log(data))
//     .catch((err) => console.log(err))

//readFile() - async/await
const readFile = async () =>{
    try {
        const data = await fs.readFile('./test.txt','utf8')
        console.log(data)
    } catch (error) {
        console.log(error)
    }
}


const writeFile = async () =>{
    try {
        await fs.writeFile('./test.txt', 'wassup')
        console.log("written...")
    } catch (error) {
        console.log(data)
    }
}

const appendFile = async () =>{
    try {
        await fs.appendFile('./test.txt', '\nwassup')
        console.log("appended...")
    } catch (error) {
        console.log(data)
    }
}

const run = async () => {
    await writeFile()
    await appendFile()
    await readFile()
}

run()