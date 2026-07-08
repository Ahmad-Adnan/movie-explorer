const omdbService = require("../services/omdbService");

exports.homePage = (req, res) => {

    res.render("index");

};

exports.searchMovie = async (req, res) => {

    const movie = req.query.movie;

    try {

        const data = await omdbService.getMovie(movie);

        if (data.Response === "False") {

            return res.render("error", {
                message: data.Error
            });

        }

        res.render("result", {
            movie: data
        });

    } catch (err) {

        console.log(err.message);

        res.render("error", {
            message: "Something went wrong."
        });

    }

};