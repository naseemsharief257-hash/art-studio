
const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const paintingRoutes = require("./routes/paintingroutes");
const orderRoutes = require("./routes/orderRoutes");
const wallBookingRoutes = require("./routes/wallBookingRoutes");
const potteryRoutes = require("./routes/potteryRoutes");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/auth", authRoutes);
app.use("/api/paintings", paintingRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/wall-bookings", wallBookingRoutes);
app.use("/api/pottery", potteryRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "Art Studio API is running"
    });
});

module.exports = app;
