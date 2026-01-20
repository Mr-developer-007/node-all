const fs = require("fs/promises");

// (async()=>{
//     console.time("end")
// const srcFile = await fs.open("first.txt","r");
// const destFile = await fs.open("second.txt","w");

// let index= -1
// while (index != 0){
//  const readResult =  await srcFile.read()  
//    index= readResult.bytesRead

// if(readResult.bytesRead < 16384){
// const indexofBuff = readResult.buffer.indexOf(0);
// const buff = Buffer.alloc(indexofBuff);
// readResult.buffer.copy(buff,0,0,indexofBuff);
// destFile.write(buff)


// }else{
// destFile.write(readResult.buffer)
// }



// }

// console.timeEnd("end")

// })()


(async()=>{
    console.time("end")
const srcFile = await fs.open("first.txt","r");
const destFile = await fs.open("second.txt","w");
const witbablestream = destFile.createWriteStream()
const readStremafile= srcFile.createReadStream()
   readStremafile.pipe(witbablestream)
readStremafile.on("end",()=>{
console.timeEnd("end")
})


})()
