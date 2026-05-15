// index.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import path from "path";
import mongoose from "mongoose";
import { fileURLToPath } from "url";
import uploadRoutes from "./routes/uploadRoutes.js";
import addOnRoutes from "./routes/addOnRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import galleryRoutes from "./routes/galleryRoutes.js";

// Import the DB connection function
import connectDB from "./config/db.js";

// Load middleware
import errorHandler from "./middleware/errorHandler.js";
import logger from "./middleware/logger.js";
import { apiLimiter } from "./middleware/rateLimiter.js";
import trimRequestBody from "./middleware/trimRequestBody.js";
import corsOptions from "./middleware/coreOptions.js";
import { getAllowedOrigins, validateEnv } from "./config/env.js";

// Load routes
import reservationRoutes from "./routes/reservationRoutes.js";
import availabilityRoutes from "./routes/availablityRoutes.js";
import invoiceRoutes from "./routes/invoiceRoutes.js";
import packageRoutes from "./routes/packageRoutes.js";

// Configure __dirname equivalent for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load configuration
dotenv.config();
validateEnv();

// Initialize express app
const app = express();
const serviceName = process.env.SERVICE_NAME || "sinharaja-api";
const startedAt = new Date();

if (process.env.NODE_ENV === "production") {
    app.set("trust proxy", 1);
}

const getDatabaseStatus = () => {
    const states = ["disconnected", "connected", "connecting", "disconnecting"];
    return states[mongoose.connection.readyState] || "unknown";
};

// Essential middleware
app.use(helmet()); // Security headers
app.use(cors(corsOptions)); // CORS configuration
app.use(express.json({ limit: "50mb" })); // Body parser for JSON
app.use(express.urlencoded({ extended: false, limit: "50mb" })); // Body parser for forms
app.use(cookieParser()); // Parse cookies
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev")); // HTTP request logger
app.use(logger); // Custom request logger
app.use(trimRequestBody); // Trim string values in request body

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "API is running",
    });
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        service: serviceName,
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
    });
});

app.get("/ready", (req, res) => {
    const database = getDatabaseStatus();
    const ready = database === "connected";

    res.status(ready ? 200 : 503).json({
        status: ready ? "ready" : "not_ready",
        service: serviceName,
        database,
        timestamp: new Date().toISOString(),
    });
});

app.get("/api/status", (req, res) => {
    res.status(200).json({
        status: "ok",
        service: serviceName,
        environment: process.env.NODE_ENV || "development",
        startedAt: startedAt.toISOString(),
        uptime: process.uptime(),
        database: getDatabaseStatus(),
        allowedOrigins: getAllowedOrigins(),
    });
});

// Apply rate limiting
app.use(apiLimiter);

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/reservations", reservationRoutes);
app.use("/api/availability", availabilityRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/packages", packageRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/addons", addOnRoutes);
app.use("/api/gallery", galleryRoutes);

// Serve static assets in production
if (process.env.NODE_ENV === "production") {
    // Set static folder
    app.use(express.static("client/build"));

    app.get("*", (req, res, next) => {
        if (req.path.startsWith("/api")) {
            return next();
        }

        res.sendFile(path.resolve(__dirname, "client", "build", "index.html"));
    });
}

// Handle unmatched routes
app.use("*", (req, res, next) => {
    const error = new Error(`Route not found: ${req.originalUrl}`);
    error.statusCode = 404;
    next(error);
});

// Error handling middleware (should be after all routes)
app.use(errorHandler);

// Connect to the database and start server
const startServer = async () => {
    try {
        await connectDB(); // Connect to MongoDB



        const User = (await import("./models/User.js")).default;
        await User.createDefaultAdmin();

        // Start the server after successful DB connection
        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => {
            console.log(
                `Server running in ${process.env.NODE_ENV} mode on port ${PORT}`
            );
        });
    } catch (error) {
        console.error("Server failed to start:", error);
    }
};

// Start the server
startServer();

// Handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
    console.error("Unhandled Promise Rejection:", err);
    // Close server & exit process
    process.exit(1);
});

export default app; // For testing purposes
