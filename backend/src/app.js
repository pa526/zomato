// create server
import express from 'express'
import authRouter from "./routes/auth.routes.js"
import foodRouter from "./routes/food.routes.js"
import foodPartnerRouter from "./routes/foodPartner.routes.js"
import cors from "cors"

import cookieParser from "cookie-parser"

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use("/api/v1/auth", authRouter)
app.use("/api/v1/food", foodRouter)
app.use("/api/v1", foodPartnerRouter)

app.get("/", (req, res) => {
    res.send("Hello World");
})

export {app}
export default app
