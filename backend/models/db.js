const mongoose=require('mongoose')


const mongo_url=process.env.MONGO_CONN;

mongoose.connect(mongo_url)
.then(()=>{
    console.log("Database connected Successfully")
})
.catch((error)=>{
console.log("Database is not connected due to some error",error)
})