const express = require("express");
const app=express()
const path=require("path")


const port=8080

app.set("view engine","ejs") 
app.set("views",path.join(__dirname,"/views"))  
// view means templates
app.get("/",(req,res) =>{
    res.render("home.ejs")
})
// when we call res.render by default the express searches for views, and inside views it searches for home 

app.listen(port,()=>{    
    console.log(`listening on the port ${port}`)
})

