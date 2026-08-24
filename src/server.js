import express from "express"
import dotenv from "dotenv"
import connectDB from "./db/db.js"
import studentRoutes from "./routes/student.route.js"

dotenv.config()
const app = express()

app.use(express.json())

const PORT = process.env.PORT || 8000

app.use("/api", studentRoutes )

connectDB()
.then(()=> {
    app.listen(PORT, ()=>{
    console.log(`Server is running successfully at port: ${PORT}`);
    
})
}).catch((err) => {
    console.log("MongoDB connection failed !!!", err)
})

