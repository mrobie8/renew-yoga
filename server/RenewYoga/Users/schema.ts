import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    _id: String,
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    firstName: String,
    lastName: String,
    email: String,
    phone: String,
    role: { type: String, enum: ["STUDENT", "TEACHER"], default: "STUDENT" },

    // Student only
    waiver: {
      signedAt: Date,
      emergencyContactName: String,
      emergencyContactPhone: String,
    },

    // Teacher only
    title: String,
    bio: [String],
    image: String,
  },
  { collection: "users", timestamps: true },
);

export default userSchema;
