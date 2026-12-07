"use strict";

const express = require("express");
const router = express.Router();
<<<<<<< Updated upstream
=======
const User = require("../models/profile");
>>>>>>> Stashed changes

function requireAuth(req, res, next) {
  if (!req.session.userId) {
    return res.redirect("/");
  }
  next();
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
    await User.findByIdAndUpdate(req.session.userId, {
      $push: { Schedule: { activityType, date, location } },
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
