import express from "express"
import connectDB from "./db.js";
import SignUpRoute from "./routes/SignUpRoutes.js"
import LoginRoute from "./routes/LoginRoutes.js"
import StudentRoute from "./routes/StudentRoutes.js"
import cors from "cors"
import dotenv from "dotenv"
dotenv.config()

const app = express();

const port = process.env.PORT || 3000

app.use(cors({
    origin: "http://localhost:5173"
}))

app.use(express.json())

app.use("/signup",SignUpRoute)
app.use("/login",LoginRoute)
app.use("/students",StudentRoute)
app.get("/", (req, res) => {
    res.json("hello world to all")
})

connectDB();

app.listen(port, () => {
    console.log(`port running successfully http://localhost:${port}`)
})

export default app