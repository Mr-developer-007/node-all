const net = require("net");
const fs = require("fs/promises")
const path = require("path")



const client = net.createConnection("8000","::1",async()=>{
const filepath = process.argv[2]
const fileName= path.basename(filepath)

const fileopen = await fs.open(filepath,"r")
const filesize = (await fileopen.stat()).size;

 const readStream = fileopen.createReadStream()
let filepercentage =0;
let filesende=0
let printmess=0

client.write(`fileName: ${fileName}-----`)

readStream.on("data",(data)=>{
  if( !client.write(data)){
readStream.pause()
  }
 filesende += data.length;
 filepercentage = Math.floor((filesende/filesize)*100)
 if(filepercentage>printmess){
  printmess=filepercentage
  process.stdout.moveCursor(0,-1)
 console.log(`${filepercentage}%`)
 }
})

client.on("drain",()=>{
  readStream.resume()
})

readStream.on("end",()=>{
  client.end()
})

})