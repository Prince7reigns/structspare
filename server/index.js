import app from './app.js'
import connectDB from './src/config/db.js'
import "dotenv/config";

connectDB().then(()=>{
 app.listen(process.env.PORT,()=>{
    console.log("express initialize successfull");
})
})
