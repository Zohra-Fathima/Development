const mongoose=require("mongoose")
const Schema=mongoose.Schema


const listingSchema=new Schema({
    title:String,
    descriptions:String,
    image: {
    filename: {
        type: String,
        default: "listingimage"
    },
    url: {
        type: String,
        default: "https://plus.unsplash.com/premium_photo-1683910767532-3a25b821f7ae?q=80&w=808&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    }
},
    price:Number,
    location:String,
    country:String
})

const listing=mongoose.model("listing", listingSchema)

module.exports=listing
