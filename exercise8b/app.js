const express = require("express");

const app = express();

const path = require("path");

const port = 3000;

const estoreRoutes = require("./routes/estoreRoutes");

// middleware
app.use("/", express.static(path.join(__dirname, "public")));
app.use(express.json());

app.use("/", estoreRoutes);

module.exports = app;
