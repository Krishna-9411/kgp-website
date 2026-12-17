
import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.get("/home", (req, res) => {
    res.send("Welcome to my kg professional");
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});