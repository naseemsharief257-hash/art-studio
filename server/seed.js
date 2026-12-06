
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");

const Painting = require("./models/Painting");
const User = require("./models/User");

dotenv.config();

const seedData = JSON.parse(
    fs.readFileSync(
        path.join(__dirname, "data", "seed.json"),
        "utf-8"
    )
);

const seedDatabase = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing from server/.env");
        }

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully");

        // Update existing painting image paths without deleting paintings
        for (const painting of seedData.paintings) {
            const result = await Painting.updateOne(
                { title: painting.title },
                {
                    $set: {
                        imageUrl: painting.imageUrl
                    }
                }
            );

            if (result.matchedCount > 0) {
                console.log(`Image path updated: ${painting.title}`);
            } else {
                console.log(`Painting not found: ${painting.title}`);
            }
        }

        console.log("Painting image path update completed");

        // Create demo admin if it does not already exist
        const adminEmail = "admin@artstudio.com";

        const existingAdmin = await User.findOne({
            email: adminEmail
        });

        if (!existingAdmin) {
            const hashedPassword = await bcrypt.hash(
                "Admin@123",
                10
            );

            await User.create({
                name: "Studio Admin",
                email: adminEmail,
                password: hashedPassword,
                role: "admin"
            });

            console.log("Demo admin created successfully");
        } else {
            console.log("Demo admin already exists");
        }

        console.log("Database setup completed successfully");

    } catch (error) {
        console.error("Seed failed:", error.message);

    } finally {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.disconnect();
            console.log("MongoDB disconnected");
        }
    }
};

seedDatabase();
