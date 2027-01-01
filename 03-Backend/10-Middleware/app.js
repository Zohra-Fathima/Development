const express=require("express")
const app=express()

// app.use((req,res,next)=>{
//     console.log("middleware")
//     next()
// })

app.use((req,res,next)=>{
    req.time=new Date(Date.now()).toString()
    console.log(req.method,req.hostname,req.path,req.time)
    next()
})

app.get("/",(req,res)=>{
    res.send("root active")
})

app.get("/random",(req,res)=>{
    res.send("this is a random page")
})

app.listen(8080,()=>{
    console.log("sever is listening")
})