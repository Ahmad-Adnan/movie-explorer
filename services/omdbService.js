const axios = require("axios");

const { API_KEY } = require("../config/config");

exports.getMovie = async (movie) => {

    const response = await axios.get(

        `https://www.omdbapi.com/?apikey=${API_KEY}&t=${encodeURIComponent(movie)}`

    );

    return response.data;

};
exports.getPopularMovies = async () => {

    const movies = [
        "Inception",
        "Interstellar",
        "Avatar",
        "Titanic",
        "Joker",
        "Oppenheimer",
        "Dune",
        "The Dark Knight"
    ];

    const requests = movies.map(movie =>
        axios.get(
            `https://www.omdbapi.com/?apikey=${API_KEY}&t=${encodeURIComponent(movie)}`
        )
    );

    const responses = await Promise.all(requests);

    return responses.map(res => res.data);

};
