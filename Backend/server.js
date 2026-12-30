require("dotenv").config();

const express = require("express");
const cors = require("cors");
const serviceRouter = require("./Routes/serviceRoute.js");

const app = express();

app.use(cors({
    origin: "http://localhost:5172"
}));

app.use(express.json());

app.use("/services", serviceRouter);

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Database connection failed:", error);
        process.exit(1);
    }
}

startServer();

