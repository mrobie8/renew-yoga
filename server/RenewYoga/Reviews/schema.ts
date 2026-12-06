import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    _id: String,
    author: { type: String, ref: "UserModel", required: true },
    poseId: { type: Number, required: true },
    poseName: String,
    text: { type: String, required: true },
  },
  { collection: "reviews", timestamps: true },
);

export default reviewSchema;
