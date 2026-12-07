"use strict";

const express = require("express");
const router = express.Router();

// Added User and Mongoose here

const User = require("../models/profile");

const mongoose = require("mongoose");

// ends here


function requireAuth(req, res, next) {
  if (!req.session.userId) {
    return res.redirect("/");
  }
  next();
}


router.get("/new", requireAuth, (req, res) => {
  res.render("newActivity");
});

router.post("/", requireAuth, (req, res) => {
  const { activityType, date, location } = req.body;
  if (!activityType || !date || !location) {
    return res.status(400).render("newActivity", { error: "Please fill in all fields." });
  }
  //Call the weather service (Member 3)
  //Save the activity to the database (Member 2)
  res.redirect("/dashboard");
});

router.post("/:id/delete", requireAuth, (req, res) => {
  const activityId = req.params.id;
  //Delete the activity from the database (Member 2)
  res.redirect("/dashboard");
});

module.exports = router