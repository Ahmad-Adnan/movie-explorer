const express = require("express");
const path = require("path");

const { PORT } = require("./config/config");

const movieRoutes = require("./routes/movieRoutes");

const app = express();

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");

app.use("/", movieRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Server Running at http://localhost:${PORT}`);
});