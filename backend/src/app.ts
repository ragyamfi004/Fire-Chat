import express from "express";

import authRoutes from "./routes/authRoutes";
import chatRoutes from "./routes/chatRoutes";
import messageRoutes from "./routes/messageRoutes";
import userRoutes from "./routes/userRoutes";

const app = express();

app.use(express.json()); //pares incoming JSON request bodies and makes them available under req.body in route handlers. This is essential for handling API requests that send data in JSON format.

app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "server is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/chats", chatRoutes);
app.use("/api/messages", messageRoutes);

export default app;
