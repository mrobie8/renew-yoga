import mongoose from "mongoose";

const savedPoseSchema = new mongoose.Schema(
  {
    _id: String,
    user: { type: String, ref: "UserModel", required: true },
    poseId: { type: Number, required: true },
    poseName: String,
    poseImage: String,
  },
  { collection: "savedPoses", timestamps: true },
);

export default savedPoseSchema;
