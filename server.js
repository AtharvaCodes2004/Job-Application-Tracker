import express from "express"
import applicationRoutes from "./Routes/application.route.js"

import authRoutes from "./Controller/auth.controller.js"
import cookieParser from "cookie-parser"
import resumeRoutes from "./Routes/resume.routes.js"


const app = express()
const port = process.env.PORT || 3000

app.use(cookieParser())
app.use(express.json())
app.use("/api/jobApplications", applicationRoutes)
app.use("/api/auth", authRoutes)
app.use("/api/resumeAnalyze", resumeRoutes)
app.listen(port, ()=>{
    console.log(`Server running on port ${port}`)
})
// app.use(cors({
//     origin: process.env.CLIENT_URL || "http://localhost:5173",
//     credentials:true
// }))