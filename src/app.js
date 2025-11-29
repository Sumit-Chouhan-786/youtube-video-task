const express = require("express");
const routes = require("./routes");
const app = express();
const path = require("path");
const cors= require("cors")

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors())
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use("/api", routes);


module.exports = app;
