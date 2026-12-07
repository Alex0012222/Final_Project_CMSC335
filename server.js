"use strict";

const path = require("path");
const express = require("express");
const session = require("express-session");
const mongoose = require("mongoose");
const {MongoStore} = require("connect-mongo");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI);

const db = mongoose.connection;
db.on("error", console.error.bind(console, "MongoDB connection error:"));
db.once("open", () => {
  console.log("Connected to MongoDB");
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
  })
);

app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));





const weatherRoutes = require("./routes/weatherRoutes");
app.use("/api/weather", weatherRoutes);

const pageRoutes = require("./routes/pageRoutes");
app.use("/", pageRoutes);

const activityRoutes = require("./routes/activityRoutes");
app.use("/activities", activityRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

<<<<<<< HEAD
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));



=======
>>>>>>> 449f4f913994e717ed5ce5a0f5b6f0ccb444153b

