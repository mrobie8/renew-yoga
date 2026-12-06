import mongoose from "mongoose";
import schema from "./schema";

const model = mongoose.model("ClassSessionModel", schema);
export default model;
