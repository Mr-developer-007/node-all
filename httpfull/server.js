const http = require("http");
const fs = require("fs/promises")

const server = http.createServer();


server.on("request",async(req,res)=>{
    if(req.url==="/"){
    res.setHeader("Content-Type", "text/html");
        const htmlfile =  await  fs.open("./index.html","r");
        const readstm =  htmlfile.createReadStream();

        readstm.pipe(res)
        readstm.on("end",()=>{
            htmlfile.close()
        })
    }
    if(req.url=="/style.css"){
    res.setHeader("Content-Type", "text/css");
        const cssfile = await fs.open("./mycss.css","r");
        const readstm = cssfile.createReadStream();
        readstm.pipe(res);
         readstm.on("end",()=>{
            cssfile.close()
        })}

        if(req.url =="/script.js"){
                res.setHeader("Content-Type", "text/js");
const jsfile = await fs.open("./myjs.js","r");
  const readstm = jsfile.createReadStream();
        readstm.pipe(res);
         readstm.on("end",()=>{
            jsfile.close()
        })
                
        }

   if(req.url=="/upload" &&  req.method==="POST"){


     const imgfile = await fs.open("./myimg.jpg","w");
     const filestream = imgfile.createWriteStream();
     req.pipe(filestream)



     req.on("end", async () => {
      await imgfile.close();
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ success: true }));
    });
   }



})



server.listen(8000,()=>{
    console.log(`http://localhost:8000`)
})

