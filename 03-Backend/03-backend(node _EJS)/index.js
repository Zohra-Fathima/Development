const express = require("express");
const app=express()
const path=require("path")


const port=8080

app.use(express.static(path.join(__dirname,"public/js")))
app.use(express.static(path.join(__dirname,"public/css")))
app.set("view engine","ejs") 
app.set("views",path.join(__dirname,"/views"))  
// view means templates
app.get("/",(req,res) =>{
    res.render("home.ejs")
})
// when we call res.render by default the express searches for views, and inside views it searches for home 


// passing data to ejs
app.get("/rolldice",(req,res)=>{
    let diceval= Math.floor(Math.random()*6)+1
    res.render("rolldice.ejs",{ num:diceval})    
}) 

app.get("/ig/:username",(req,res)=>{
    let {username}= req.params
    const instadata=require("./data.json")
    const data=instadata[username]
    if(data){
        res.render("instagram",{data})
    }else{
        res.render("error.ejs")
    }
    
})


app.listen(port,()=>{    
    console.log(`listening on the port ${port}`)
})
