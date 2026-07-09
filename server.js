const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
require("dotenv").config(); // Ensure your environment variables are loaded (.env)

// Import the database connection function
const connectDB = require("./server/config/db");

const app = express();
app.use(cors());
app.use(express.json());

// Establish connection to MongoDB
connectDB();

const server = http.createServer(app);

const io = new Server(server, {
    cors: { origin: "*" },
});

app.use((req, res, next) => {
    req.io = io;
    next();
});

// ROUTES
const authRoutes = require("./server/routes/authRoutes.js");
const menuRoutes = require("./server/routes/menuRoutes.js");
const orderRoutes = require("./server/routes/orderRoutes.js");

app.use("/api/auth", authRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);

// SOCKET
io.on("connection", (socket) => {
    console.log("User connected:", socket.id);
});

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Smart-Restaurant API is running successfully 🚀",
    });
});


const PORT = process.env.PORT || 8080;

server.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});