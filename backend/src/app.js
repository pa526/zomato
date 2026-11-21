// create server
import express from 'express'
import authRouter from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use("/api/users", authRouter)

app.get("/", (req, res) => {
    res.send("Hello World");
})

export {app}