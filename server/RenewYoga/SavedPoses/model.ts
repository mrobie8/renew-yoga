import mongoose from "mongoose";
import schema from "./schema";

const model = mongoose.model("SavedPoseModel", schema);
export default model;
