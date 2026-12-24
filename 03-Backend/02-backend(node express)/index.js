const express=require("express")
const app=express()

let port=3000

app.listen(port,() => {
    console.log((`app is listening on port ${port}`))
})

// app.get("/",(req,res)=>{
//     res.send("welcome to home path")
// })
// app.get("/contact",(req,res)=>{
//     res.send("you contacted contact path")
// })
// app.get("/help",(req,res)=>{
//     res.send("you contacted help path")
// })

// app.get("/ *splat",(req,res)=>{
//     res.send("this path does not exists")
// })


// app.use((req,res) => {
//     // console.log(req)
//     console.log("request received")
//     // res.send({
//     //     name:"zohra",
//     //     pet:"gori"
//     // })
//     res.send("<h1>this is a response which contains fruits information <ul><li> banana</li><li> kiwi</li></ul></h1>")
// })


// app.get("/:username",(req,res)=>{
//     let {username}=req.params
//     res.send(`welcome to the page of ${username}`)
// })

app.get("/search",(req,res)=>{
    let {q}=req.query;
    res.send(`search results for query: ${q}`)
})