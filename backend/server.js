// start server
import dotenv from "dotenv"

dotenv.config();

import { app } from "./src/app.js";
import connectDB from "./src/db/db.js";

await connectDB();

const port = process.env.PORT || 3000

app.listen(port, () => {
    console.log(`Server is listening on port ${port}`)
})