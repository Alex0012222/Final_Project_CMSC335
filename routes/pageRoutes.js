"use strict";

const express = require("express");
const router = express.Router();

// Added User and Mongoose here

const User = require("../models/profile");

const mongoose = require("mongoose");

// ends here

router.get("/", (req, res) => {
  res.render("index");
});

router.get("/login", (req, res) => {
  res.render("login")
});

router.get("/signup", (req, res) => {
  res.render("signup")
});

router.post("/login", (req, res) => {
  const { name, password } = req.body;
  if (!name || !password) {
    return res.status(400).render("index", { error: "Please enter both name and password."});
  }
  //Find or create the user in the database (Member 2)


  req.session.userId = "some_user_id";
  res.redirect("/dashboard");
});

// I added this new route for sign up
router.post("/signup", (req, res) => {
  const { name, password } = req.body;
  if (!name || !password) {
    return res.status(400).render("index", { error: "Please enter both name and password." });
  }

  // you can delete this part if you want

  (async () => {
      try {
          await mongoose.connect(process.env.MONGO_CONNECTION_STRING);

          const User = await User.find({Name: name});

          if (User.length !== 0){
            return res.status(400).render("index", { error: "That User Name already exist! Enter a new User Name." });
          } else{
            await User.create({
              Name: name,
              Password: password,
            });
          }
      } catch (err) {
          console.error(err);
      } finally {
          mongoose.disconnect();
      }
  })();

  ends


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


