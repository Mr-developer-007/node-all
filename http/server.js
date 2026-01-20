const http = require("http");
const server = http.createServer()
server.on("request",(req,res)=>{
    console.log(req.url)
    console.log(req.method)
    console.log(req.headers)
    req.on("data",(chunk)=>{
        console.log(chunk.toString("utf-8"))
        res.write("okk")
    })
})





server.listen(8000,()=>{
    console.log(`app run on serve http://localhost:8000`)
})
