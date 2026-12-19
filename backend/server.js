const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");


const registerRoute = require("./routes/registerRoute")

dotenv.config();

const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";


const corsOptions = {
  origin: CLIENT_URL,
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
};

const app = express();

app.use(cors(corsOptions))
app.use(express.json())
app.use(cookieParser())


app.use("/", registerRoute);



app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is running"
    });
});

app.listen(PORT, () => {
  console.log("server is running");
  console.log(`http://localhost:${PORT}`);
})