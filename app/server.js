const express = require("express");
const client = require("prom-client");

const app = express();

client.collectDefaultMetrics();

app.get("/", (req, res) => {
  res.send("DevOps Assignment Working");
});

app.get("/health", (req, res) => {
  res.status(200).send("Healthy");
});

app.get("/metrics", async (req, res) => {
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
});

app.listen(3000, () => {
  console.log("Application Running on Port 3000");
});
