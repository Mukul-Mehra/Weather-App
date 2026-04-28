const {
  fetchWeatherForCity,
  fetchDailyAdvice,
} = require("../services/externalApiService");

const getWeather = async (req, res, next) => {
  try {
    const city = (req.query.city || "").trim();
    if (!city) {
      return res.status(400).json({
        success: false,
        error: "City is required",
      });
    }

    const weather = await fetchWeatherForCity(city);
    res.json({
      success: true,
      data: weather,
    });
  } catch (error) {
    next(error);
  }
};

const getAdvice = async (req, res, next) => {
  try {
    const advice = await fetchDailyAdvice();
    res.json({
      success: true,
      data: advice,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getWeather, getAdvice };
