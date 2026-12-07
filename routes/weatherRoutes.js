"use strict";


const express = require("express");
const router = express.Router();

// Added User and Mongoose here

const User = require("../models/profile");

const mongoose = require("mongoose");

// ends here


router.get("/", (req, res) => {
  res.json({ message: "Welcome to the Weather API" });
});

module.exports = router;
