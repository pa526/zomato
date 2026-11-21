import mongoose from "mongoose";

import dns from "dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = async(req, res) => {
    try {
        const response = await mongoose.connect(`${process.env.MONGODB_URI}/food-view`);
        console.log("MONGODB CONNECTED SUCCESSFULLY")
    } catch(error) {
        console.log("MONGODB CONNECTION ERROR: ", error.message);
    }
}

export default connectDB