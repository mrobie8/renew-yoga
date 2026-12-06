import mongoose from "mongoose";
import schema from "./schema";

const model = mongoose.model("BookingModel", schema);
export default model;
