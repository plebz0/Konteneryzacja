import mongoose from "mongoose";

export default mongoose.model("User",
    new mongoose.Schema({
        username: String,
        displayName: String,
        role: String,
        passwordHash: String
    })
);