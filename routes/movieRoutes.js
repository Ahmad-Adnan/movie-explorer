const express = require("express");

const router = express.Router();

const movieController = require("../controllers/movieController");

router.get("/", movieController.homePage);

router.get("/search", movieController.searchMovie);

module.exports = router;
router.get("/about", (req, res) => {
    res.render("about");
});