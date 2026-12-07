"use strict";

const express = require("express");
const router = express.Router();
<<<<<<< Updated upstream
=======
const bcrypt = require("bcrypt");
const User = require("../models/profile");
>>>>>>> Stashed changes

router.get("/", (req, res) => {
  res.render("index");
});

// Added these two for the new two pages

router.get("/login", (req, res) => {
  res.render("login", { error: null });
});

router.get("/signup", (req, res) => {
  res.render("signup", { error: null });
});

<<<<<<< Updated upstream
// ends here

router.post("/login", (req, res) => {
  const { name, password } = req.body;
  if (!name || !password) {
    return res.status(400).render("index", { error: "Please enter both name and password." });
  }
  //Find or create the user in the database (Member 2)

  req.session.userId = "some_user_id";
  res.redirect("/dashboard");
});
router.post("/signup", (req, res) => {
=======
router.post("/login", async (req, res) => {
  const { name, password } = req.body;
  if (!name || !password) {
    return res.status(400).render("login", { error: "Please enter both name and password." });
  }
  try {
    const user = await User.findOne({ Name: name });
    if (!user) {
      return res.status(400).render("login", { error: "Invalid name or password." });
    }
    const match = await bcrypt.compare(password, user.Password);
    if (!match) {
      return res.status(400).render("login", { error: "Invalid name or password." });
    }
    req.session.userId = user._id;
    res.redirect("/dashboard");
  } catch (err) {
    console.error(err);
    res.status(500).render("login", { error: "Something went wrong. Please try again." });
  }
});

router.post("/signup", async (req, res) => {
>>>>>>> Stashed changes
  const { name, password } = req.body;
  if (!name || !password) {
    return res.status(400).render("signup", { error: "Please enter both fields." });
  }
  try {
    const existing = await User.findOne({ Name: name });
    if (existing) {
      return res.status(400).render("signup", { error: "That username already exists." });
    }
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ Name: name, Password: hashed });
    req.session.userId = user._id;
    res.redirect("/dashboard");
  } catch (err) {
    console.error(err);
    res.status(500).render("signup", { error: "Something went wrong. Please try again." });
  }
});

router.get("/dashboard", (req, res) => {
  if (!req.session.userId) {
    return res.redirect("/");
  }
  res.render("dashboard");
});

router.get("/profile", async (req, res) => {
  if (!req.session.userId) {
    return res.redirect("/");
  }
  try {
    const user = await User.findById(req.session.userId);
    res.render("profile", { user });
  } catch (err) {
    console.error(err);
    res.status(500).render("dashboard", { error: "Could not load profile." });
  }
});

router.post("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).render("dashboard", { error: "Failed to log out. Please try again." });
    }
    res.redirect("/");
  });
});

module.exports = router;
