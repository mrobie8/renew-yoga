import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const CONNECTION_STRING =
  process.env.DATABASE_CONNECTION_STRING || "mongodb://127.0.0.1:27017/renew-yoga";
mongoose.connect(CONNECTION_STRING);

const app = express();
app.use(cors({ credentials: true, origin: process.env.CLIENT_URL || "http://localhost:3000" }));
app.use(express.json());

app.get("/api/hello", (req, res) => {
  res.json({
    message: "Hello from the Renew Yoga server",
    database: mongoose.connection.readyState === 1 ? "connected" : "not connected",
  });
});

app.listen(process.env.PORT || 4000);