const http = require("http");
const Agent = new  http.Agent({
    keepAlive :true
})

const request = http.request({
    agent:Agent,
    hostname:"localhost",
    port:"8000",
    method:"POST",
    path:"/create",
    headers:{
        "Content-Type":"application/json",
        "name":"bjhghuiui"

    }
})
request.on("response",(response)=>{
    console.log(response.rawHeaders)
    console.log(response.statusMessage)
    console.log(response.statusMessage)
    console.log(response.statusMessage)
})

// request.writeHead(200, { "name": "application/json" });
request.write("hellow")