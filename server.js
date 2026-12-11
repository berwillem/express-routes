// imports :
const express = require("express");
const app = express();
require("dotenv").config();
const routes = require("./routes/index");
const port = process.env.PORT || 5000;
const mongoose = require("mongoose");
var cors = require("cors");

// middlewares :
app.use(cors());
app.use(express.json());
// routes :
app.use("/api", routes);
// server running :
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
// connection to database :
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
  });
