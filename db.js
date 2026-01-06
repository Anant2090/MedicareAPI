const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/medicare_system")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));
