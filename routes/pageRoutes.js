"use strict";

const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.render("index");
});

// Added these two for the new two pages

router.get("/login", (req, res) => {
  res.render("login")
});

router.get("/signup", (req, res) => {
  res.render("signup")
});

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
  const { name, password } = req.body;
  if (!name || !password) {
    return res.status(400).render("signup", { error: "Please enter both fields." });
  }
  // Create the user in the database (Member 2)
  req.session.userId = "some_user_id";
  res.redirect("/dashboard");
});

router.get("/dashboard", (req, res) => {
  if (!req.session.userId) {
    return res.redirect("/");
  }
  res.render("dashboard");
});

router.get("/profile", (req, res) => {
  if (!req.session.userId) {
    return res.redirect("/");
  }
  //Fetch user data from the database (Member 2)
  res.render("profile");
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


