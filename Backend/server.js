const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/weather", async (req, res) => {
  try {
    const location = req.query.location;

    if (!location) {
      return res.status(400).json({ error: "Location is required" });
    }

    const response = await axios.get(
      "http://api.weatherapi.com/v1/current.json",
      {
        params: {
          key: process.env.WEATHER_API_KEY,
          q: location,
          aqi: "yes",
        },
      }
    );

    const data = response.data;

   res.json({
  city: data.location.name,
  temperature: data.current.temp_c,
  condition: data.current.condition.text,
  icon: data.current.condition.icon,
  humidity: data.current.humidity,
  windSpeed: data.current.wind_kph,
  feelsLike: data.current.feelslike_c,
});


  } catch (error) {
    res.status(500).json({ error: "Failed to fetch weather" });
  }
});

app.listen(process.env.PORT, () =>
  console.log(`Server running on http://localhost:${process.env.PORT}`)
);
