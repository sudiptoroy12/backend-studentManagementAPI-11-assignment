import express from "express"
import dotenv from "dotenv"
import connectDB from "./db/db.js"
import studentRoutes from "./routes/student.route.js"
import authRoutes from "./routes/auth.route.js"

dotenv.config()
const app = express()



const PORT = process.env.PORT || 8000

app.use(express.json())

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
  });
app.get("/", (req, res) => {
    res.send("Welcome to the Student Management API");
  })

app.use("/api/auth", authRoutes )

app.use("/api", studentRoutes )

connectDB()
.then(()=> {
    app.listen(PORT, ()=>{
    console.log(`Server is running successfully at port: ${PORT}`);
    
})
}).catch((err) => {
    console.log("MongoDB connection failed !!!", err)
})

