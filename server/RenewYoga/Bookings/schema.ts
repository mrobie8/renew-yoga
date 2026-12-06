import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    _id: String,
    student: { type: String, ref: "UserModel", required: true },
    session: { type: String, ref: "ClassSessionModel", required: true },
  },
  { collection: "bookings", timestamps: true },
);

export default bookingSchema;
