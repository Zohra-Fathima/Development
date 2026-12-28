const mongoose = require('mongoose');

main()
    .then(()=>{
        console.log("connected")
    })
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/amazon');
}

const bookSchema=mongoose.Schema({
    title:{
        type:String,
        required:true,
         maxlength:20
    },
    author:{
        type:String,
    },
    price:{
        type:Number,
        min:1
    },
    discount:{
        type:Number,
        default:0
    },
    category:{
        type:String,
        enum:["fiction","non-fiction"]
    }
})

const Book=mongoose.model("Book",bookSchema)

Book.findByIdAndUpdate("6b32405f0e88ce04a6d7d520",{price:-50},{runValidators:true})
.then((res)=>{
    console.log(res)
})
.catch((err)=>{
    console.log(err)
})


// let book1= new Book({
//     title:"stranger things",
//     price:9000,
//     category:"fiction"
// })

// book1.save()
// .then((res)=>{
//     console.log(res)
// })
// .catch((err)=>{
//     console.log(err)
// })