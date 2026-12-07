const mongoose = require("mongoose");

const activity = new mongoose.Schema({
  activityType: { type: String, required: true },
  date: { type: String, required: true },
  location: { type: String, required: true },
  forecast: { type: {forecastTemp: Number, feelsLikeTemp: Number, humidity: Number, weatherDescription: String, windSpeed: Number}, required: false },
});

const User = new mongoose.Schema({
  Name: { type: String, required: true, unique: true },
  Password: { type: String, required: true },
  Schedule: { type: [activity], default: [] },
});

const user = mongoose.model("User", User);
module.exports = user;
