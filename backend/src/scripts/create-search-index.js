import mongoose from "mongoose";
import { connectDB } from "../config/db.js"
import { indexes } from "../models/chunk.model.js";



await connectDB();

const chunk = mongoose.connection.collection("chunks");


for (const index of indexes) {
    await chunk.createSearchIndex(index);
    console.log(`Created search index: ${index.name}`);
}