const express=require("express")
const app=express()
const mongoose=require("mongoose")
const listing=require("./models/listing.js")
const MONGO_URL='mongodb://127.0.0.1:27017/wanderlust';
const path=require("path")

main().then(()=>{
    console.log("connected to database")
}).catch((err)=>{
    console.log(err)
})

async function main(){
    await mongoose.connect(MONGO_URL)
}

app.set("view engine","ejs")
app.set("views",path.join(__dirname,"views"))

app.get("/",(req,res)=>{
    res.send("get request executed successfully")
})

//index route
app.get("/listings",async(req,res)=>{
    const alllistings=await listing.find({})
    res.render("./listings/index.ejs",{alllistings})
})
// app.get("/testlisting",async(req,res)=>{
//     let samplelisting=new listing({
//         title:"my new villa",
//         description:"by the beach",
//         price:200,
//         location:"dubai viea",
//         country:"dubai"
//     })
//     await samplelisting.save()
//     res.send("successful testing")
// })


app.listen(8080,()=>{
    console.log("server is listening on port " )
})