const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");


const registerRoute = require("./routes/registerRoute")

const PORT = 5000 || process.env.PORT;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";


const corsOptions = {
  origin: CLIENT_URL,
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
};

dotenv.config();
const app = express();

app.use(cors(corsOptions))
app.use(express.json())
app.use(cookieParser())


app.use("/register", registerRoute);


app.listen(PORT, ()=>{
    console.log("server is running");
    console.log(`http://localhost:${PORT}`);
})