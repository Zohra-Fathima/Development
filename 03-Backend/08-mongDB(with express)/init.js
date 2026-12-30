const mongoose=require("mongoose")
const Chat=require("./models/chat.js")

main()
.then(()=>{
    console.log("connected successfully")
})
.catch(err=> console.log(err))

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp')
}

let allchats=[
    {
        from:"zohra",
        to:"fathima",
        msg:"hey fathima",
        created_at:new Date(),
    },
    {
        from:"gori",
        to:"kali",
        msg:"hey kali",
        created_at:new Date(),
    },
    {
        from:"chotu",
        to:"golu",
        msg:"hey golu",
        created_at:new Date(),
    },
    {
        from:"meera",
        to:"jira",
        msg:"hey jira",
        created_at:new Date(),
    }
]


Chat.insertMany(allchats)


