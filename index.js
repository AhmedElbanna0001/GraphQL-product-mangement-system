const express = require("express");

// create express app
const app = express();
app.listen(3000, () => {
  console.log("Express server live on port 3000");
});

app.get("/", (req, res) => {
  res.send("Welocme to product mangement system using GraphQL API");
});
