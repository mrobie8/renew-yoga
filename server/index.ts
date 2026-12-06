import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import session from "express-session";
import UserRoutes from "./RenewYoga/Users/routes";
import ClassSessionRoutes from "./RenewYoga/ClassSessions/routes";
import BookingRoutes from "./RenewYoga/Bookings/routes";
import ReviewRoutes from "./RenewYoga/Reviews/routes";
import SavedPoseRoutes from "./RenewYoga/SavedPoses/routes";

const CONNECTION_STRING =
  process.env.DATABASE_CONNECTION_STRING ||
  "mongodb://127.0.0.1:27017/renew-yoga";
mongoose.connect(CONNECTION_STRING);

const app = express();
app.use(
  cors({
    credentials: true,
    origin: process.env.CLIENT_URL || "http://localhost:3000",
  }),
);

const sessionOptions: session.SessionOptions = {
  secret: process.env.SESSION_SECRET || "renew-yoga",
  resave: false,
  saveUninitialized: false,
};
if (process.env.SERVER_ENV !== "development") {
  sessionOptions.proxy = true;
  sessionOptions.cookie = {
    sameSite: "none",
    secure: true,
    domain: process.env.SERVER_URL,
  };
}
app.use(session(sessionOptions));
app.use(express.json());

UserRoutes(app);
ClassSessionRoutes(app);
BookingRoutes(app);
ReviewRoutes(app);
SavedPoseRoutes(app);
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from the Renew Yoga server" });
});

app.listen(process.env.PORT || 4000);
