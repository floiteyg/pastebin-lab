const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Per aspera ad astra\n");
});

app.listen(8080, () => {
  console.log("Pastebin app running on port 8080");
});
