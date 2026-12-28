const mongoose = require('mongoose');

main()
    .then(()=>{
        console.log("connected")
    })
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    age:Number
})

const User=mongoose.model("User",userSchema)//model is a class which is used to create documents, and the User is a class whcih we created and then we creatd the user1 object 


User.deleteMany({age :{$gt:20}}).then((res)=>{
    console.log(res)
})


// User.find({})
// .then((res)=>{
//     console.log(res)
// })
// .catch((err)=>[
//     console.log(err)
// ])

// User.insertMany([
//     {name:"tony",email:"tony@gmail.com",age:50},
//     {name:"ell",email:"ell@gmail.com",age:43},
//     {name:"peter",email:"petrey@gmail.com",age:23},
// ])


// const user2=new User(
//     {
//         name:"eve",
//         email:"eve@gmail.jom",
//         age:25
//     }
// )

// user2.save()
// .then((res)=>{
//     console.log(res)

// })
// .catch((err)=>{
//     console.log(err)
// })