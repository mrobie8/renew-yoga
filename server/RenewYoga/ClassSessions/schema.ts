import mongoose from "mongoose";

const classSessionSchema = new mongoose.Schema(
  {
    _id: String,
    title: { type: String, required: true },
    startsAt: { type: Date, required: true },
    durationMin: { type: Number, default: 60 },
    capacity: { type: Number, default: 20 },
    price: { type: Number, default: 27 },
    teacher: { type: String, ref: "UserModel", required: true },
    status: {
      type: String,
      enum: ["SCHEDULED", "CANCELLED"],
      default: "SCHEDULED",
    },
  },
  { collection: "classSessions", timestamps: true },
);

export default classSessionSchema;
