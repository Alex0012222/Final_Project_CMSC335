"use strict";

const express = require("express");
const router = express.Router();
const User = require("../models/profile");

function requireAuth(req, res, next) {
  if (!req.session.userId) {
    return res.redirect("/");
  }
  next();
}

// Function to fetch weather forecast for a given location and date
// Returned as an array of temperature, feels like temperature, humidity, weather description, and wind speed for matched date.
// Must input city, state, country in the location parameter (e.g., "Los Angeles, CA, US") and date in YYYY-MM-DD format.
async function getForecast(location, date) {
  const key = process.env.OPENWEATHER_API_KEY;
  const isZip = /^\d{5}$/.test(location.trim());
  const url = isZip
    ? `https://api.openweathermap.org/geo/1.0/zip?zip=${location.trim()},US&appid=${key}`
    : `https://api.openweathermap.org/geo/1.0/direct?q=${location}&limit=1&appid=${key}`;
  try {
    // Fetch the latitude and longitude for the location
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Failed to fetch location data");
    }
    const data = await response.json();
    // Check if the location was found
    if (!data || (Array.isArray(data) && data.length === 0)) {
      throw new Error("Location not found");
    }
    const { lat, lon } = Array.isArray(data) ? data[0] : data;
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=imperial&appid=${key}`;
    const forecastResponse = await fetch(forecastUrl);
    if (!forecastResponse.ok) {
      throw new Error("Failed to fetch weather forecast");
    }
    const forecastData = await forecastResponse.json();
    // Find the forecast for the specific date
    const forecastForDate = forecastData.list.find((entry) => {
      const entryDate = new Date(entry.dt * 1000);
      // Extract date part of timestamp and compare with the provided date (in YYYY-MM-DD format)
      return entryDate.toISOString().split("T")[0] === date;
    });
    if (!forecastForDate) {
      throw new Error("No forecast available for the specified date");
    }
    // Returning the temperature, feels like temperature, humidity, weather description, and wind speed for matched date.
    return {
      forecastTemp: forecastForDate.main.temp,
      feelsLikeTemp: forecastForDate.main.feels_like,
      humidity: forecastForDate.main.humidity,
      weatherDescription: forecastForDate.weather[0].description,
      windSpeed: forecastForDate.wind.speed,
    };
  } catch (error) {
    console.error("Failed to fetch weather data:", error);
    return null;
  }
}

router.get("/new", requireAuth, (req, res) => {
  res.render("newActivity", { error: null });
});

router.post("/", requireAuth, async (req, res) => {
  const { activityType, date, location } = req.body;
  if (!activityType || !date || !location) {
    return res.status(400).render("newActivity", { error: "Please fill in all fields." });
  }
  try {
    //Call the weather service (Member 3)
    const forecast = await getForecast(location, date);
    await User.findByIdAndUpdate(req.session.userId, {
      $push: { Schedule: { activityType, date, location, forecast } },
    });
    res.redirect("/dashboard");
  } catch (err) {
    console.error(err);
    res.status(500).render("newActivity", { error: "Could not save activity." });
  }
});

router.post("/:id/delete", requireAuth, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.session.userId, {
      $pull: { Schedule: { _id: req.params.id } },
    });
    res.redirect("/dashboard");
  } catch (err) {
    console.error(err);
    res.redirect("/dashboard");
  }
});

module.exports = router;
