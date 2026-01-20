const Butter = require("./Butter");

 const app = new  Butter();


 app.get("/",async(req,res)=>{
 
   
  return  res.status(201).json({ok:"dd"})
    
 })

 app.post("/",async(req,res)=>{

 })


 app.listen(8000,()=>{
    console.log(`http://localhost:8000`)
 })




