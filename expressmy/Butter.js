const http = require("http")
const { json } = require("stream/consumers")


class Butter {
constructor (){
this.routesGet={

}
this.routesPost={

}



this.server = http.createServer()

this.server.on("request",async(request,response)=>{
    

response.sendText=async(text)=>{
    response.setHeader("Content-Type","text")
  response.end(text)
}
response.json=async(jsonData)=>{
  response.setHeader("Content-Type", "application/json");
    response.end(JSON.stringify(jsonData))
}


response.status = async(code)=>{
  response.statusCode = code;
  return 
}

if(!this.routesGet[request.url]){
  response.statusCode =404
  response.end(JSON.stringify({error:"url not found"}))
  /
}
if(request.method=="GET"){

  this.routesGet[request.url](request,response)
}





})



}




get(path,cb){
this.routesGet[path] =cb
}
post(path,cb){
this.routesPost[path] = cb
}



listen(prot,cb){
this.server.listen(prot,()=>{
    cb()
})
}



}

module.exports= Butter