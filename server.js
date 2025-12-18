const express = require("express");
const { sequelize, connectDb } = require("./config/db");
const app = express();

connectDb();
sequelize
  .sync()
  .then(() => {
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch((err) => {
    console.log(err);
  });
