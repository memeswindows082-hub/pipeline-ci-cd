const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Pipeline CI/CD funcionando!");
});

module.exports = app;