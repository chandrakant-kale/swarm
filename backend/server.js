const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(cors({
    origin: "http://localhost:5173"
}))

const PORT = 5000 || process.env.PORT;

app.get("/",(req, res)=>{
    res.send("hello swarm");
})

app.listen(PORT,()=>{
console.log("server is running");
console.log(`on http://localhost:${PORT}`);
})