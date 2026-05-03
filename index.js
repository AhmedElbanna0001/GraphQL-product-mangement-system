const express = require("express");
const { createHandler } = require("graphql-http/lib/use/express");
const graphqlSchema = require("./schema.js");
// create express app
const app = express();
app.listen(3000, () => {
  console.log("Express server live on port 3000");
});

app.get("/", (req, res) => {
  res.send("Welocme to product mangement system using GraphQL API");
});

//GraphQL endpoint
app.all(
  "/graphql",
  createHandler({
    schema: graphqlSchema,
    //Global error formatter
    formatError: (err) => {
      if (err.originalError) {
        const message = err.originalError.message;
        return message;
      }
      return err;
    },
  }),
);
