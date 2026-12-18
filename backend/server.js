const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const registerRoute = require("./routes/registerRoute")

dotenv.config();
const app = express();


app.use(cors({
    origin:"http://localhost:5173"
}))

app.use(express.json())

const PORT = 5000 || process.env.PORT;

app.use("/register", registerRoute);


app.listen(PORT, ()=>{
    console.log("server is running");
    console.log(`http://localhost:${PORT}`);
})