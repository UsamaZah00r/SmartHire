import http from "http";
import express from "express";
import dotenv from "dotenv";
dotenv.config();

import cors from "cors";
import cookieParser from "cookie-parser";
import { Server as SocketIOServer } from "socket.io";
import jwt from "jsonwebtoken"; 

import userRouter from "./router/user.router.js";
import jobRouter from "./router/job.router.js";
import applicationRouter from "./router/application.router.js";
import notificationRouter from "./router/notification.router.js";

import "./DB/db.js";

const app = express();
const server = http.createServer(app);

const allowedOrigins = [
  "http://localhost:5173",
  process.env.FRONTEND_URL
];


const io = new SocketIOServer(server, {
  cors: {
    origin: allowedOrigins,
    credentials: true,
  },
});

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

app.use(express.static("public"));

const connectedUsers = {};


io.use((socket, next) => {
  const token = socket.handshake.auth.token;
  if (!token) {
    return next(new Error("Authentication error"));
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return next(new Error("Authentication error"));
    socket.userId = decoded.id;
    next();
  });
});

io.on("connection", (socket) => {
  socket.join(socket.userId);
  connectedUsers[socket.userId] = socket.id;

  socket.on("disconnect", () => {
    delete connectedUsers[socket.userId];
  });
});

export const sendNotification = (userId, notification) => {
  io.to(userId).emit("new_notification", notification);
};

app.use("/user", userRouter);
app.use("/jobs", jobRouter);
app.use("/application", applicationRouter);
app.use("/notification", notificationRouter);

export { io, connectedUsers };

const PORT = process.env.PORT || 8000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));

export { app };
