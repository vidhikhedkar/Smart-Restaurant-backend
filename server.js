require("dotenv").config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const connectDB = require("./server/config/db.js");
const cors = require("cors");

connectDB();

const app = express();
const server = http.createServer(app);

// CORS setup for frontend
app.use(cors({
  origin: "http://localhost:5173",  // frontend URL
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));

app.use(express.json());

// Make io available in routes
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true
    }
});

app.use((req, res, next) => {
    req.io = io;
    next();
});

// Socket handlers
require("./socket")(io);

// Routes
app.use("/api/auth", require("./server/routes/authRoutes"));
app.use("/api/menu", require("./server/routes/menuRoutes"));
app.use("/api/orders", require("./server/routes/orderRoutes"));

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
