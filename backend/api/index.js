import connectDB from "../src/db/db.js"
import { app } from "../src/app.js"

await connectDB()

export default app
