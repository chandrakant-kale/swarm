const express = require("express");

const registercontroller = require("../controllers/registerControllers");
const registerLimiter = require("../middlewares/limits/registerLimit");

const router = express.Router();

router.post("/register", registerLimiter, registercontroller);

module.exports = router;