const express = require("express");
const { getWeather, getAdvice } = require("../controllers/apiController");

const router = express.Router();

router.get("/weather", getWeather);
router.get("/advice", getAdvice);

module.exports = router;
