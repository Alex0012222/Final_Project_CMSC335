const mongoose = require("mongoose");

const activity = new mongoose.Schema({
   title: { type: String, required: true },
   day: { type: String, required: true },
   startTime: String,
   endTime: String,
});

const User = new mongoose.Schema({
   Name: {
      type: String,
      required: true,
   },
   Password: {
      type: String,
      required: true,
   },
   Schedule: {
      type: [activity],
      default: [],
   },
});

const user = mongoose.model("User", User);
module.exports = user;
