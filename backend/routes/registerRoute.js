const express = require("express");

const registercontroller = require("../controllers/registerControllers");

const router = express.Router();

router.post("/", registercontroller);

module.exports = router;